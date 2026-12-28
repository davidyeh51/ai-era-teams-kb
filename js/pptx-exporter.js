/**
 * AI時代團隊知識庫 — McKinsey 16:9 PPTX Generator (Client-side via PptxGenJS)
 * Converts slide definitions + inline/same-origin SVGs + 3-part speaker notes
 * into an editable PowerPoint (.pptx) deck.
 */
(function () {
  const FONT = 'Microsoft JhengHei';
  const C = {
    navy950: '081226',
    navy900: '0F1E3D',
    navy700: '1E3A8A',
    cobalt: '2563EB',
    gold: 'D97706',
    goldLight: 'FEF3C7',
    goldText: 'FCD34D',
    emerald: '059669',
    emeraldBg: 'ECFDF5',
    slate900: '0F172A',
    slate700: '334155',
    slate500: '64748B',
    slate200: 'E2E8F0',
    slate50: 'F8FAFC',
    white: 'FFFFFF',
  };

  async function svgUrlToPngDataUrl(url, targetW = 1600) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('SVG fetch failed: ' + url);
    const svgText = await res.text();
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const objUrl = URL.createObjectURL(blob);

    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = objUrl;
      });
      const ratio = (img.naturalHeight || 400) / (img.naturalWidth || 960);
      const w = targetW;
      const h = Math.round(targetW * ratio);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      return { data: canvas.toDataURL('image/png'), aspect: ratio };
    } finally {
      URL.revokeObjectURL(objUrl);
    }
  }

  function cleanText(el) {
    return (el?.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function extractStructuredBlocks(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const svgImg = doc.querySelector('.svg-frame img');
    const svgSrc = svgImg ? svgImg.getAttribute('src') : null;

    const cards = Array.from(doc.querySelectorAll('.mck-card')).map((card) => {
      const title = cleanText(card.querySelector('h4'));
      const items = Array.from(card.querySelectorAll('li')).map((li) => cleanText(li));
      const paras = Array.from(card.querySelectorAll('p')).map((p) => cleanText(p)).filter(Boolean);
      const variant = card.classList.contains('gold')
        ? 'gold'
        : card.classList.contains('emerald')
          ? 'emerald'
          : card.classList.contains('navy')
            ? 'navy'
            : 'default';
      return { title, items, paras, variant };
    });

    const tableEl = doc.querySelector('table.mck-table');
    let tableRows = null;
    if (tableEl) {
      tableRows = Array.from(tableEl.querySelectorAll('tr')).map((tr) =>
        Array.from(tr.querySelectorAll('th, td')).map((cell) => ({
          text: cleanText(cell),
          isHeader: cell.tagName === 'TH',
        }))
      );
    }

    const takeaway = cleanText(doc.querySelector('.takeaway-bar'));
    return { svgSrc, cards, tableRows, takeaway };
  }

  function addMcKinseyChrome(slide, s, total, deckTitle) {
    slide.background = { color: C.white };
    // Top Navy Bar
    slide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.1, fill: { color: C.navy700 } });
    // Kicker + Page Badge
    slide.addText(s.section, {
      x: 0.55,
      y: 0.22,
      w: 9.5,
      h: 0.28,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.cobalt,
    });
    slide.addText(`Slide ${s.no} / ${total}`, {
      x: 11.4,
      y: 0.2,
      w: 1.38,
      h: 0.28,
      align: 'right',
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.slate500,
    });
    // Action Title
    slide.addText(s.title, {
      x: 0.55,
      y: 0.5,
      w: 12.23,
      h: 0.72,
      fontFace: FONT,
      fontSize: 19,
      bold: true,
      color: C.navy900,
      valign: 'top',
    });
    // Divider
    slide.addShape('line', {
      x: 0.55,
      y: 1.24,
      w: 12.23,
      h: 0,
      line: { color: C.slate200, width: 1 },
    });
    // Footer
    slide.addShape('rect', { x: 0, y: 7.12, w: 13.333, h: 0.38, fill: { color: C.slate50 } });
    slide.addText(`AI時代團隊知識庫｜${deckTitle}`, {
      x: 0.55,
      y: 7.18,
      w: 8.5,
      h: 0.25,
      fontFace: FONT,
      fontSize: 9,
      color: C.slate500,
    });
    slide.addText('嚴格忠於原書來源 · 麥肯錫金字塔架構 · 繁體中文', {
      x: 9.0,
      y: 7.18,
      w: 3.78,
      h: 0.25,
      align: 'right',
      fontFace: FONT,
      fontSize: 9,
      color: C.slate500,
    });
  }

  function renderCardsRow(slide, cards, yStart, height) {
    if (!cards || !cards.length) return;
    const n = Math.min(cards.length, 3);
    const gap = 0.24;
    const totalW = 12.23;
    const cardW = (totalW - gap * (n - 1)) / n;

    cards.slice(0, n).forEach((card, idx) => {
      const x = 0.55 + idx * (cardW + gap);
      const isNavy = card.variant === 'navy';
      const fillCol = isNavy
        ? C.navy900
        : card.variant === 'gold'
          ? 'FFFBEB'
          : card.variant === 'emerald'
            ? C.emeraldBg
            : C.slate50;
      const accentCol =
        card.variant === 'gold' ? C.gold : card.variant === 'emerald' ? C.emerald : C.navy700;

      slide.addShape('rect', {
        x,
        y: yStart,
        w: cardW,
        h: height,
        fill: { color: fillCol },
        line: { color: isNavy ? C.navy700 : C.slate200, width: 1 },
      });
      slide.addShape('rect', {
        x,
        y: yStart,
        w: cardW,
        h: 0.06,
        fill: { color: accentCol },
      });

      let cursorY = yStart + 0.14;
      if (card.title) {
        slide.addText(card.title, {
          x: x + 0.16,
          y: cursorY,
          w: cardW - 0.32,
          h: 0.36,
          fontFace: FONT,
          fontSize: 12.5,
          bold: true,
          color: isNavy ? C.goldText : C.navy900,
        });
        cursorY += 0.38;
      }

      const textRuns = [];
      card.paras.forEach((p) => {
        textRuns.push({
          text: p + '\n',
          options: { fontFace: FONT, fontSize: 10.5, color: isNavy ? 'E2E8F0' : C.slate700 },
        });
      });
      card.items.forEach((it) => {
        textRuns.push({
          text: `• ${it}\n`,
          options: { fontFace: FONT, fontSize: 10.5, color: isNavy ? 'E2E8F0' : C.slate700, paraSpaceAfter: 4 },
        });
      });

      if (textRuns.length) {
        slide.addText(textRuns, {
          x: x + 0.16,
          y: cursorY,
          w: cardW - 0.32,
          h: Math.max(0.5, yStart + height - cursorY - 0.1),
          valign: 'top',
          breakLine: false,
        });
      }
    });
  }

  async function exportDeckToPptx({ slides, fileName, deckTitle, bookTitle, bookSub, bookMeta }) {
    if (typeof window.PptxGenJS === 'undefined') {
      throw new Error('PptxGenJS 程式庫尚未載入，請稍後再試或檢查網路連線。');
    }

    const pptx = new window.PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.author = 'AI時代團隊知識庫 (David Yeh)';
    pptx.title = deckTitle;

    for (const s of slides) {
      const slide = pptx.addSlide();

      // Add 3-part McKinsey Speaker Notes
      if (s.notes) {
        slide.addNotes(
          `① 本頁結論：\n${s.notes.conclusion}\n\n② 補充說明（原書數據與案例）：\n${s.notes.evidence}\n\n③ 下一頁轉場：\n${s.notes.transition}`
        );
      }

      if (s.isCover) {
        slide.background = { color: C.navy900 };
        slide.addShape('rect', { x: 0, y: 0, w: 13.333, h: 0.14, fill: { color: C.gold } });
        slide.addText('BOOK-01 · 15 分鐘麥肯錫高階導讀簡報 · 18 頁完整版', {
          x: 0.85,
          y: 1.1,
          w: 8.5,
          h: 0.38,
          fontFace: FONT,
          fontSize: 12,
          bold: true,
          color: C.goldText,
        });
        slide.addText(bookTitle || '閃速團隊 Flash Teams', {
          x: 0.85,
          y: 1.65,
          w: 11.6,
          h: 0.95,
          fontFace: FONT,
          fontSize: 38,
          bold: true,
          color: C.white,
        });
        slide.addText(
          bookSub ||
            'AI 時代領導者必須從「圍繞固定團隊追求效率」，轉向「圍繞具體問題按需集結內外部專家、重新設計人機互補與隨需而變的協作結構」。',
          {
            x: 0.85,
            y: 2.75,
            w: 11.4,
            h: 1.15,
            fontFace: FONT,
            fontSize: 17,
            color: 'DBEAFE',
          }
        );

        const metaBoxes = bookMeta || [
          { k: '原著作者（史丹佛大學）', v: '梅利莎·瓦倫丁（管理學）\n邁克爾·伯恩斯坦（計算機科學）' },
          { k: '研究基礎與出版', v: '10 年史丹佛實驗室實證\n湛廬文化 · 譯者：徐中' },
          { k: '管理者核心角色轉型', v: '從「監督一群人」\n升級為「協作的設計者」' },
        ];
        metaBoxes.forEach((m, idx) => {
          const x = 0.85 + idx * 3.92;
          slide.addShape('rect', {
            x,
            y: 4.45,
            w: 3.68,
            h: 1.4,
            fill: { color: '162D59' },
            line: { color: '3B82F6', width: 1 },
          });
          slide.addText(m.k, {
            x: x + 0.2,
            y: 4.62,
            w: 3.28,
            h: 0.3,
            fontFace: FONT,
            fontSize: 10.5,
            bold: true,
            color: idx === 2 ? C.goldText : '93C5FD',
          });
          slide.addText(m.v, {
            x: x + 0.2,
            y: 4.98,
            w: 3.28,
            h: 0.72,
            fontFace: FONT,
            fontSize: 13,
            bold: true,
            color: C.white,
          });
        });
        continue;
      }

      addMcKinseyChrome(slide, s, slides.length, deckTitle);
      const { svgSrc, cards, tableRows, takeaway } = extractStructuredBlocks(s.html);

      const bottomLimit = takeaway ? 6.22 : 6.95;

      if (svgSrc) {
        const hasCards = cards.length > 0;
        const imgMaxH = hasCards ? 3.55 : bottomLimit - 1.45;
        try {
          const png = await svgUrlToPngDataUrl(svgSrc);
          let w = 11.6;
          let h = w * png.aspect;
          if (h > imgMaxH) {
            h = imgMaxH;
            w = h / png.aspect;
          }
          const x = (13.333 - w) / 2;
          slide.addImage({ data: png.data, x, y: 1.38, w, h });
        } catch (err) {
          console.warn('SVG embed fallback:', err);
        }

        if (hasCards) {
          renderCardsRow(slide, cards, 5.08, bottomLimit - 5.08);
        }
      } else if (tableRows && tableRows.length) {
        const pptxRows = tableRows.map((row) =>
          row.map((cell) => ({
            text: cell.text,
            options: {
              fontFace: FONT,
              fontSize: cell.isHeader ? 11 : 10,
              bold: cell.isHeader,
              color: cell.isHeader ? C.white : C.slate900,
              fill: { color: cell.isHeader ? C.navy900 : C.white },
              valign: 'top',
            },
          }))
        );
        const tblH = cards.length ? 3.65 : bottomLimit - 1.45;
        slide.addTable(pptxRows, {
          x: 0.55,
          y: 1.4,
          w: 12.23,
          h: tblH,
          border: { pt: 0.75, color: C.slate200 },
          margin: [5, 7, 5, 7],
        });
        if (cards.length) {
          renderCardsRow(slide, cards, 5.25, bottomLimit - 5.25);
        }
      } else {
        renderCardsRow(slide, cards, 1.42, bottomLimit - 1.42);
      }

      if (takeaway) {
        slide.addShape('rect', {
          x: 0.55,
          y: 6.32,
          w: 12.23,
          h: 0.68,
          fill: { color: C.navy900 },
        });
        slide.addShape('rect', {
          x: 0.55,
          y: 6.32,
          w: 0.1,
          h: 0.68,
          fill: { color: C.gold },
        });
        slide.addText(takeaway, {
          x: 0.78,
          y: 6.38,
          w: 11.85,
          h: 0.56,
          fontFace: FONT,
          fontSize: 11,
          bold: true,
          color: C.white,
          valign: 'middle',
        });
      }
    }

    await pptx.writeFile({ fileName: fileName || 'presentation.pptx' });
  }

  window.AITKB_EXPORT_PPTX = exportDeckToPptx;
})();
