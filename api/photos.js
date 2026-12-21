/**
 * GC Foto App — Vercel Serverless API (Zero Dependencies, Node 18+)
 *
 * Guarda fotos optimizadas en `galeria/fotos/` y actualiza `galeria/galeria.json`
 * directamente en el repositorio de GitHub mediante commits atómicos con `[skip ci]`
 * para NO disparar deploys en Vercel hasta tocar "Publicar" (`POST /api/publish`).
 *
 * Variables de entorno en Vercel:
 *   - GITHUB_TOKEN           : Fine-grained PAT con permiso "Contents: Read and write"
 *   - GITHUB_OWNER           : Usuario u organización de GitHub (ej. "Germyc")
 *   - GITHUB_REPO            : Nombre del repositorio (ej. "germycode")
 *   - GITHUB_BRANCH          : (Opcional) Rama destino ("main" en Production, "preview" en Preview)
 *   - FOTOAPP_PIN            : (Recomendado) PIN de acceso para proteger subidas, ediciones, borrados y publicación
 *   - VERCEL_DEPLOY_HOOK_URL : (Opcional) Deploy Hook de Vercel
 *   - FOTOAPP_I18N_LANGS     : (Opcional) Idiomas destino para traducción automática al guardar (default: "en,zh"; usar "none" para desactivar)
 */

const crypto = require("crypto");

const MAX_BODY_BYTES = 15 * 1024 * 1024; // 15 MB
const GALERIA_JSON_PATH = "galeria/galeria.json";
const PORTFOLIO_HTML_PATH = "portfolio/index.html";
const FOTOS_PREFIX = "galeria/fotos/";
const SKIP_TAG = "[skip ci]";

function getConfig() {
  const token = process.env.GITHUB_TOKEN || "";
  const owner = process.env.GITHUB_OWNER || "";
  const repo = process.env.GITHUB_REPO || "";
  const branch = process.env.GITHUB_BRANCH || "main";
  const deployHook = process.env.VERCEL_DEPLOY_HOOK_URL || "";
  const pin = (process.env.FOTOAPP_PIN || "").trim();
  const rawI18n = process.env.FOTOAPP_I18N_LANGS;
  let i18nLangs = ["en", "zh"];
  if (typeof rawI18n === "string") {
    const cleaned = rawI18n.trim().toLowerCase();
    if (!cleaned || cleaned === "none" || cleaned === "off" || cleaned === "false") {
      i18nLangs = [];
    } else {
      i18nLangs = cleaned
        .split(",")
        .map((l) => l.trim())
        .filter((l) => l && l !== "es");
    }
  }
  return { token, owner, repo, branch, deployHook, pin, i18nLangs };
}

async function translateText(text, targetLang) {
  const clean = String(text || "").trim();
  if (!clean || !targetLang || targetLang === "es") return "";
  const tl = targetLang === "zh" ? "zh-CN" : targetLang;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "gc-foto-app" },
    });
    if (!res.ok) return "";
    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) return "";
    return data[0]
      .map((part) => (Array.isArray(part) && typeof part[0] === "string" ? part[0] : ""))
      .join("")
      .trim();
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

async function buildItemI18n(title, description, langs) {
  const cleanTitle = String(title || "").trim();
  const cleanDesc = String(description || "").trim();
  if (!Array.isArray(langs) || langs.length === 0 || (!cleanTitle && !cleanDesc)) {
    return undefined;
  }
  const entries = await Promise.all(
    langs.map(async (lang) => {
      const [tTitle, tDesc] = await Promise.all([
        cleanTitle ? translateText(cleanTitle, lang) : Promise.resolve(""),
        cleanDesc ? translateText(cleanDesc, lang) : Promise.resolve(""),
      ]);
      const obj = {};
      if (tTitle) obj.title = tTitle;
      if (tDesc) obj.description = tDesc;
      return [lang, obj];
    })
  );
  const i18n = {};
  for (const [lang, obj] of entries) {
    if (obj.title || obj.description) {
      i18n[lang] = obj;
    }
  }
  return Object.keys(i18n).length > 0 ? i18n : undefined;
}

function isPinValid(req, cfg) {
  if (!cfg.pin) return true;
  const provided = String(req.headers["x-fotoapp-pin"] || "").trim();
  if (!provided) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(cfg.pin, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function setNoCache(res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.setHeader("Pragma", "no-cache");
}

function sendJson(res, status, payload) {
  setNoCache(res);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function sanitizeSlug(text) {
  const clean = (text || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return clean.slice(0, 45) || "foto";
}

function sanitizeProjectUrl(raw) {
  let u = String(raw || "").trim();
  if (!u) return "";
  if (/^www\./i.test(u)) u = "https://" + u;
  try {
    const parsed = new URL(u);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
    return parsed.href;
  } catch {
    return "";
  }
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function readTextFile(cfg, filePath) {
  try {
    const file = await ghFetch(
      cfg,
      `/contents/${filePath}?ref=${encodeURIComponent(cfg.branch)}`
    );
    return Buffer.from(file.content || "", "base64").toString("utf8");
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

function buildPortfolioHtml(templateHtml, photos) {
  const featured = (Array.isArray(photos) ? photos : []).filter(
    (p) => p && p.visible !== false && Boolean(p.inPortfolio)
  );

  let cardsHtml = "";
  if (featured.length === 0) {
    cardsHtml = `      <div class="live-gallery-empty">
        <p>Pronto vas a ver aquí los casos destacados del portfolio. También podés explorar la <a href="/galeria/" class="demo-footnote-link">galería completa en vivo</a>.</p>
      </div>`;
  } else {
    cardsHtml = featured
      .map((item) => {
        const title = item.title || "Proyecto GermyCode";
        const desc = item.description || "";
        const i18n = item.i18n && typeof item.i18n === "object" ? item.i18n : {};
        const enTitle = (i18n.en && i18n.en.title) || "";
        const zhTitle = (i18n.zh && i18n.zh.title) || "";
        const enDesc = (i18n.en && i18n.en.description) || "";
        const zhDesc = (i18n.zh && i18n.zh.description) || "";
        const titleAttrs = `data-i18n-es="${escapeHtml(title)}"${enTitle ? ` data-i18n-en="${escapeHtml(enTitle)}"` : ""}${zhTitle ? ` data-i18n-zh="${escapeHtml(zhTitle)}"` : ""}`;
        const descAttrs = `data-i18n-es="${escapeHtml(desc)}"${enDesc ? ` data-i18n-en="${escapeHtml(enDesc)}"` : ""}${zhDesc ? ` data-i18n-zh="${escapeHtml(zhDesc)}"` : ""}`;
        const imgSrc = "../" + String(item.image || "").replace(/^\.?\//, "");
        const projectUrl = sanitizeProjectUrl(item.url);
        const ctaHtml = projectUrl
          ? `\n          <a class="btn btn-outline portfolio-visit-btn" href="${escapeHtml(projectUrl)}" data-original-href="${escapeHtml(projectUrl)}" target="_blank" rel="noopener noreferrer"><span data-i18n="gal_visit_prefix">Visitar</span> <span ${titleAttrs}>${escapeHtml(title)}</span> ↗</a>`
          : "";
        return `      <article class="portfolio-card">
        <img class="portfolio-thumb" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}" loading="lazy" decoding="async">
        <div class="portfolio-body">
          <h2 ${titleAttrs}>${escapeHtml(title)}</h2>
          ${desc ? `<p ${descAttrs}>${escapeHtml(desc)}</p>` : ""}${ctaHtml}
        </div>
      </article>`;
      })
      .join("\n");
  }

  const itemListElements = featured.map((item, idx) => {
    const title = item.title || "Proyecto GermyCode";
    const entry = {
      "@type": "ListItem",
      position: idx + 1,
      name: title,
      item: {
        "@type": "CreativeWork",
        name: title,
        description: item.description || "",
        image: "https://www.germycode.com.ar/" + String(item.image || "").replace(/^\.?\//, ""),
        creator: { "@id": "https://www.germycode.com.ar/#localbusiness" },
      },
    };
    const projectUrl = sanitizeProjectUrl(item.url);
    if (projectUrl) entry.item.url = projectUrl;
    return entry;
  });

  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": "https://www.germycode.com.ar/portfolio/#webpage",
          url: "https://www.germycode.com.ar/portfolio/",
          name: "Portfolio de Proyectos Web Entregados | GermyCode Burzaco",
          description:
            "Casos reales de sitios web, mostradores digitales y soluciones a medida desarrolladas por GermyCode en Burzaco y Zona Sur.",
          inLanguage: "es-AR",
          isPartOf: { "@id": "https://www.germycode.com.ar/#website" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: itemListElements,
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Inicio",
              item: "https://www.germycode.com.ar/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Portfolio",
              item: "https://www.germycode.com.ar/portfolio/",
            },
          ],
        },
      ],
    },
    null,
    2
  );

  let updated = templateHtml;
  const cardsRegex = /<!-- PORTFOLIO_CARDS_START -->[\s\S]*?<!-- PORTFOLIO_CARDS_END -->/;
  if (cardsRegex.test(updated)) {
    updated = updated.replace(
      cardsRegex,
      `<!-- PORTFOLIO_CARDS_START -->\n${cardsHtml}\n      <!-- PORTFOLIO_CARDS_END -->`
    );
  }

  const ldRegex = /<!-- PORTFOLIO_JSONLD_START -->[\s\S]*?<!-- PORTFOLIO_JSONLD_END -->/;
  if (ldRegex.test(updated)) {
    updated = updated.replace(
      ldRegex,
      `<!-- PORTFOLIO_JSONLD_START -->\n  <script type="application/ld+json">\n${jsonLd}\n  </script>\n  <!-- PORTFOLIO_JSONLD_END -->`
    );
  }

  return updated;
}

function decodeDataUrl(dataUrl) {
  const match = /^data:image\/(jpeg|jpg|png|webp);base64,(.+)$/s.exec(dataUrl || "");
  if (!match) {
    throw new Error("Formato de imagen no válido (se espera JPEG, PNG o WebP en base64).");
  }
  const ext = match[1].toLowerCase() === "jpeg" ? "jpg" : match[1].toLowerCase();
  const base64 = match[2].replace(/\s+/g, "");
  const buf = Buffer.from(base64, "base64");
  if (!buf.length) throw new Error("La imagen recibida está vacía.");
  return { ext, base64, sizeBytes: buf.length };
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > MAX_BODY_BYTES) {
      throw new Error("La imagen supera el tamaño máximo permitido (15 MB).");
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function ghFetch(cfg, endpoint, options = {}) {
  const url = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}${endpoint}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "gc-foto-app",
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!res.ok) {
    const msg = (data && data.message) || `GitHub API error (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function getBranchHead(cfg) {
  const ref = await ghFetch(cfg, `/git/ref/heads/${encodeURIComponent(cfg.branch)}`);
  const commitSha = ref.object.sha;
  const commit = await ghFetch(cfg, `/git/commits/${commitSha}`);
  return {
    commitSha,
    treeSha: commit.tree.sha,
    message: commit.message || "",
  };
}

async function readGalleryJson(cfg) {
  try {
    const file = await ghFetch(
      cfg,
      `/contents/${GALERIA_JSON_PATH}?ref=${encodeURIComponent(cfg.branch)}`
    );
    const content = Buffer.from(file.content || "", "base64").toString("utf8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.status === 404) return [];
    throw err;
  }
}

async function commitChanges(cfg, { upserts = [], deletes = [], message }) {
  const head = await getBranchHead(cfg);
  const treeItems = [];

  for (const file of upserts) {
    const blob = await ghFetch(cfg, "/git/blobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: file.content,
        encoding: file.encoding || "utf-8",
      }),
    });
    treeItems.push({
      path: file.path,
      mode: "100644",
      type: "blob",
      sha: blob.sha,
    });
  }

  for (const path of deletes) {
    treeItems.push({
      path,
      mode: "100644",
      type: "blob",
      sha: null,
    });
  }

  let newTreeSha = head.treeSha;
  if (treeItems.length > 0) {
    const newTree = await ghFetch(cfg, "/git/trees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        base_tree: head.treeSha,
        tree: treeItems,
      }),
    });
    newTreeSha = newTree.sha;
  }

  const newCommit = await ghFetch(cfg, "/git/commits", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      tree: newTreeSha,
      parents: [head.commitSha],
    }),
  });

  await ghFetch(cfg, `/git/refs/heads/${encodeURIComponent(cfg.branch)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sha: newCommit.sha, force: false }),
  });

  return newCommit.sha;
}

function attachPreviewUrl(item) {
  if (!item || !item.filename) return item;
  return {
    ...item,
    previewUrl: `/api/photos?file=${encodeURIComponent(item.filename)}`,
  };
}

module.exports = async function handler(req, res) {
  const cfg = getConfig();
  if (!cfg.token || !cfg.owner || !cfg.repo) {
    return sendJson(res, 500, {
      error: "Faltan variables de entorno en Vercel: GITHUB_TOKEN, GITHUB_OWNER y GITHUB_REPO.",
    });
  }

  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;
  const action = url.searchParams.get("action") || "";
  const fileParam = url.searchParams.get("file") || "";
  const idFromQuery = url.searchParams.get("id") || "";
  const idFromPath = pathname.startsWith("/api/photos/")
    ? decodeURIComponent(pathname.slice("/api/photos/".length).replace(/\/+$/, ""))
    : "";
  const photoId = idFromPath || idFromQuery;

  try {
    // 1. Health, estado de publicación y validación de PIN
    if (req.method === "GET" && (pathname === "/api/health" || action === "health")) {
      const head = await getBranchHead(cfg);
      const hasUnpublished = head.message.includes(SKIP_TAG);
      return sendJson(res, 200, {
        ok: true,
        mode: "vercel-github",
        folder: `${cfg.owner}/${cfg.repo}/galeria/`,
        branch: cfg.branch,
        supportsPublish: true,
        hasUnpublished,
        requiresPin: Boolean(cfg.pin),
        pinValid: isPinValid(req, cfg),
      });
    }

    // 2. Proxy de imagen recién subida (funciona en repos públicos y privados antes del redeploy)
    if (req.method === "GET" && fileParam) {
      const safeName = fileParam.replace(/[^a-zA-Z0-9._-]/g, "");
      if (!safeName) return sendJson(res, 400, { error: "Nombre de archivo inválido." });
      const ghUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${FOTOS_PREFIX}${encodeURIComponent(safeName)}?ref=${encodeURIComponent(cfg.branch)}`;
      const imgRes = await fetch(ghUrl, {
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          Accept: "application/vnd.github.raw+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "gc-foto-app",
        },
      });
      if (!imgRes.ok) return sendJson(res, 404, { error: "Imagen no encontrada." });
      const ext = safeName.split(".").pop().toLowerCase();
      const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
      const buf = Buffer.from(await imgRes.arrayBuffer());
      res.statusCode = 200;
      res.setHeader("Content-Type", mime);
      res.setHeader("Cache-Control", "private, max-age=300");
      return res.end(buf);
    }

    // 3. Validación de PIN para cualquier operación de escritura o publicación
    if (req.method !== "GET" && !isPinValid(req, cfg)) {
      return sendJson(res, 401, {
        error: "PIN requerido o incorrecto.",
        code: "PIN_REQUIRED",
      });
    }

    // 4. Publicar todos los cambios pendientes y regenerar /portfolio/index.html estático
    if (req.method === "POST" && (pathname === "/api/publish" || action === "publish")) {
      const upserts = [];
      const [photos, portfolioTemplate] = await Promise.all([
        readGalleryJson(cfg),
        readTextFile(cfg, PORTFOLIO_HTML_PATH),
      ]);
      if (portfolioTemplate) {
        const nextPortfolioHtml = buildPortfolioHtml(portfolioTemplate, photos);
        if (nextPortfolioHtml !== portfolioTemplate) {
          upserts.push({
            path: PORTFOLIO_HTML_PATH,
            content: nextPortfolioHtml,
            encoding: "utf-8",
          });
        }
      }

      if (cfg.deployHook) {
        if (upserts.length > 0) {
          await commitChanges(cfg, {
            upserts,
            message: `portfolio: sincronizar casos estáticos ${SKIP_TAG}`,
          });
        }
        const hookRes = await fetch(cfg.deployHook, { method: "POST" });
        if (!hookRes.ok) throw new Error(`Deploy Hook respondió ${hookRes.status}`);
      } else {
        await commitChanges(cfg, {
          upserts,
          message: "galeria: publicar cambios y actualizar portfolio en la web",
        });
      }
      return sendJson(res, 200, { ok: true, published: true, portfolioUpdated: upserts.length > 0 });
    }

    // 5. Listar fotos desde GitHub (siempre fresco, incluso antes del redeploy)
    if (req.method === "GET") {
      const photos = await readGalleryJson(cfg);
      return sendJson(res, 200, photos.map(attachPreviewUrl));
    }

    // 5B. Reordenar galería (POST ?action=reorder o PUT /api/photos)
    if (req.method === "PUT" || (req.method === "POST" && action === "reorder")) {
      const body = await readJsonBody(req);
      const order = body && body.order;
      if (!Array.isArray(order)) {
        return sendJson(res, 400, { error: "Se espera una lista 'order' de IDs." });
      }
      const photos = await readGalleryJson(cfg);
      const byId = new Map(photos.map((p) => [String(p.id), p]));
      const reordered = [];
      const seen = new Set();
      for (const pid of order) {
        const key = String(pid);
        if (byId.has(key) && !seen.has(key)) {
          reordered.push(byId.get(key));
          seen.add(key);
        }
      }
      for (const p of photos) {
        const key = String(p.id);
        if (!seen.has(key)) reordered.push(p);
      }

      await commitChanges(cfg, {
        upserts: [
          {
            path: GALERIA_JSON_PATH,
            content: JSON.stringify(reordered, null, 2) + "\n",
            encoding: "utf-8",
          },
        ],
        message: `galeria: actualizar orden ${SKIP_TAG}`,
      });

      return sendJson(res, 200, reordered.map(attachPreviewUrl));
    }

    // 6. Subir nueva foto (commit atómico con [skip ci])
    if (req.method === "POST") {
      const body = await readJsonBody(req);
      const title = String(body.title || "").trim();
      const description = String(body.description || "").trim();
      const imageData = String(body.image || "").trim();
      if (!imageData) return sendJson(res, 400, { error: "Falta la imagen." });

      const { ext, base64, sizeBytes } = decodeDataUrl(imageData);
      const id = String(Date.now());
      const filename = `${sanitizeSlug(title)}_${id}.${ext}`;
      const imagePath = `${FOTOS_PREFIX}${filename}`;

      const i18n = await buildItemI18n(title, description, cfg.i18nLangs);

      const item = {
        id,
        title,
        description,
        ...(i18n ? { i18n } : {}),
        url: sanitizeProjectUrl(body.url),
        inPortfolio: Boolean(body.inPortfolio),
        image: imagePath,
        filename,
        sizeBytes,
        visible: body.visible === undefined ? true : Boolean(body.visible),
        date: new Date().toISOString(),
      };

      const photos = await readGalleryJson(cfg);
      photos.unshift(item);

      await commitChanges(cfg, {
        upserts: [
          { path: imagePath, content: base64, encoding: "base64" },
          { path: GALERIA_JSON_PATH, content: JSON.stringify(photos, null, 2) + "\n", encoding: "utf-8" },
        ],
        message: `galeria: agregar ${filename} ${SKIP_TAG}`,
      });

      return sendJson(res, 201, attachPreviewUrl(item));
    }

    // 7. Editar foto/texto existente (commit atómico con [skip ci])
    if (req.method === "PATCH") {
      if (!photoId) return sendJson(res, 400, { error: "Falta el ID de la foto." });
      const body = await readJsonBody(req);
      const hasTitle = Object.prototype.hasOwnProperty.call(body, "title");
      const hasDesc = Object.prototype.hasOwnProperty.call(body, "description");
      const hasUrl = Object.prototype.hasOwnProperty.call(body, "url");
      const hasInPortfolio = Object.prototype.hasOwnProperty.call(body, "inPortfolio");
      const hasVisible = Object.prototype.hasOwnProperty.call(body, "visible");
      const imageData = String(body.image || "").trim();

      const photos = await readGalleryJson(cfg);
      const target = photos.find((p) => String(p.id) === String(photoId));
      if (!target) return sendJson(res, 404, { error: "Foto no encontrada." });

      const prevTitle = String(target.title || "");
      const prevDesc = String(target.description || "");
      if (hasTitle) target.title = String(body.title || "").trim();
      if (hasDesc) target.description = String(body.description || "").trim();
      if (hasUrl) target.url = sanitizeProjectUrl(body.url);
      if (hasInPortfolio) target.inPortfolio = Boolean(body.inPortfolio);
      if (hasVisible) target.visible = Boolean(body.visible);

      const textChanged = target.title !== prevTitle || target.description !== prevDesc;
      if (cfg.i18nLangs.length > 0 && (textChanged || (!target.i18n && (target.title || target.description)))) {
        const nextI18n = await buildItemI18n(target.title, target.description, cfg.i18nLangs);
        if (nextI18n) {
          target.i18n = nextI18n;
        } else if (!target.title && !target.description) {
          delete target.i18n;
        }
      }

      const upserts = [];
      const deletes = [];

      if (imageData) {
        const { ext, base64, sizeBytes } = decodeDataUrl(imageData);
        const oldFilename = target.filename;
        const newFilename = `${sanitizeSlug(target.title || "")}_${Date.now()}.${ext}`;
        const newPath = `${FOTOS_PREFIX}${newFilename}`;
        upserts.push({ path: newPath, content: base64, encoding: "base64" });
        if (oldFilename && oldFilename !== newFilename) {
          deletes.push(`${FOTOS_PREFIX}${oldFilename}`);
        }
        target.filename = newFilename;
        target.image = newPath;
        target.sizeBytes = sizeBytes;
      }

      upserts.push({
        path: GALERIA_JSON_PATH,
        content: JSON.stringify(photos, null, 2) + "\n",
        encoding: "utf-8",
      });

      await commitChanges(cfg, {
        upserts,
        deletes,
        message: `galeria: editar ${target.filename || photoId} ${SKIP_TAG}`,
      });

      return sendJson(res, 200, attachPreviewUrl(target));
    }

    // 8. Eliminar foto (commit atómico con [skip ci])
    if (req.method === "DELETE") {
      if (!photoId) return sendJson(res, 400, { error: "Falta el ID de la foto." });
      const photos = await readGalleryJson(cfg);
      const idx = photos.findIndex((p) => String(p.id) === String(photoId));
      if (idx === -1) return sendJson(res, 404, { error: "Foto no encontrada." });

      const [removed] = photos.splice(idx, 1);
      const deletes = removed.filename ? [`${FOTOS_PREFIX}${removed.filename}`] : [];

      await commitChanges(cfg, {
        upserts: [
          {
            path: GALERIA_JSON_PATH,
            content: JSON.stringify(photos, null, 2) + "\n",
            encoding: "utf-8",
          },
        ],
        deletes,
        message: `galeria: eliminar ${removed.filename || photoId} ${SKIP_TAG}`,
      });

      return sendJson(res, 200, { ok: true, id: photoId });
    }

    return sendJson(res, 405, { error: "Método no permitido." });
  } catch (err) {
    console.error("GC Foto App API error:", err);
    return sendJson(res, err.status && err.status >= 400 && err.status < 600 ? err.status : 500, {
      error: err.message || "Error interno del servidor.",
    });
  }
};
