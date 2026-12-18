import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

// Standard A4 portrait dimensions at 96 DPI (210mm x 297mm)
const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

/**
 * Ensures external images inside a cloned node won't taint the canvas during export.
 */
async function sanitizeImagesForExport(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      const src = img.getAttribute('src') || '';
      if (!src || src.startsWith('data:') || src.startsWith('blob:')) {
        return;
      }
      try {
        const res = await fetch(src, { mode: 'cors' });
        if (!res.ok) throw new Error('Image fetch failed');
        const blob = await res.blob();
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
        img.src = dataUrl;
      } catch {
        // Hide external image if CORS blocks reading it so export never fails
        img.style.display = 'none';
      }
    })
  );
}

/**
 * Renders any `.printable-document` element into a crisp, strictly 1-page A4 PNG data URL.
 * Automatically scales content proportionally if it exceeds 1123px so ALL info stays on 1 A4 page.
 */
export async function renderElementToSinglePageA4Png(
  sourceElement: HTMLElement
): Promise<string> {
  // Build offscreen A4 container
  const host = document.createElement('div');
  host.style.position = 'fixed';
  host.style.left = '-12000px';
  host.style.top = '0';
  host.style.width = `${A4_WIDTH_PX}px`;
  host.style.height = `${A4_HEIGHT_PX}px`;
  host.style.backgroundColor = '#ffffff';
  host.style.overflow = 'hidden';
  host.style.zIndex = '-9999';
  host.style.pointerEvents = 'none';

  const sheet = document.createElement('div');
  sheet.style.width = `${A4_WIDTH_PX}px`;
  sheet.style.height = `${A4_HEIGHT_PX}px`;
  sheet.style.backgroundColor = '#ffffff';
  sheet.style.overflow = 'hidden';
  sheet.style.position = 'relative';

  const clone = sourceElement.cloneNode(true) as HTMLElement;
  clone.style.width = `${A4_WIDTH_PX}px`;
  clone.style.maxWidth = `${A4_WIDTH_PX}px`;
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';
  clone.style.border = 'none';
  clone.style.borderRadius = '0';
  clone.style.backgroundColor = '#ffffff';
  clone.style.padding = '24px 32px';
  clone.style.boxSizing = 'border-box';

  // Remove any hidden print-excluded elements inside clone
  clone.querySelectorAll('.no-print').forEach((el) => el.remove());

  sheet.appendChild(clone);
  host.appendChild(sheet);
  document.body.appendChild(host);

  try {
    await sanitizeImagesForExport(clone);

    // Allow fonts & layout to settle
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    const naturalHeight = clone.scrollHeight;
    if (naturalHeight > A4_HEIGHT_PX) {
      const scale = Math.max(0.55, (A4_HEIGHT_PX - 12) / naturalHeight);
      clone.style.transform = `scale(${scale})`;
      clone.style.transformOrigin = 'top left';
      clone.style.width = `${Math.round(A4_WIDTH_PX / scale)}px`;
      clone.style.maxWidth = `${Math.round(A4_WIDTH_PX / scale)}px`;
      await new Promise((r) => requestAnimationFrame(r));
    }

    const dataUrl = await toPng(sheet, {
      width: A4_WIDTH_PX,
      height: A4_HEIGHT_PX,
      pixelRatio: 2.5,
      backgroundColor: '#ffffff',
      cacheBust: true,
    });

    return dataUrl;
  } finally {
    document.body.removeChild(host);
  }
}

function dataUrlToBlob(dataUrl: string): Blob {
  const parts = dataUrl.split(',');
  const mimeMatch = parts[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const binary = atob(parts[1]);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    arr[i] = binary.charCodeAt(i);
  }
  return new Blob([arr], { type: mime });
}

function triggerDownload(blobOrUrl: Blob | string, filename: string) {
  const url =
    typeof blobOrUrl === 'string' ? blobOrUrl : URL.createObjectURL(blobOrUrl);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (typeof blobOrUrl !== 'string') {
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
}

export async function exportDocumentAsImage(
  sourceElement: HTMLElement,
  filenameBase: string
): Promise<File> {
  const pngDataUrl = await renderElementToSinglePageA4Png(sourceElement);
  const blob = dataUrlToBlob(pngDataUrl);
  const fileName = `${filenameBase}.png`;
  triggerDownload(blob, fileName);
  return new File([blob], fileName, { type: 'image/png' });
}

export async function generateDocumentImageFile(
  sourceElement: HTMLElement,
  filenameBase: string
): Promise<File> {
  const pngDataUrl = await renderElementToSinglePageA4Png(sourceElement);
  const blob = dataUrlToBlob(pngDataUrl);
  return new File([blob], `${filenameBase}.png`, { type: 'image/png' });
}

export async function exportDocumentAsPdf(
  sourceElement: HTMLElement,
  filenameBase: string
): Promise<File> {
  const pngDataUrl = await renderElementToSinglePageA4Png(sourceElement);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  // Strictly 1 single A4 page (210mm x 297mm)
  pdf.addImage(pngDataUrl, 'PNG', 0, 0, 210, 297, undefined, 'FAST');

  const fileName = `${filenameBase}.pdf`;
  const pdfBlob = pdf.output('blob');
  triggerDownload(pdfBlob, fileName);
  return new File([pdfBlob], fileName, { type: 'application/pdf' });
}

export async function generateDocumentPdfFile(
  sourceElement: HTMLElement,
  filenameBase: string
): Promise<File> {
  const pngDataUrl = await renderElementToSinglePageA4Png(sourceElement);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  pdf.addImage(pngDataUrl, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  const pdfBlob = pdf.output('blob');
  return new File([pdfBlob], `${filenameBase}.pdf`, { type: 'application/pdf' });
}

export function getPublicDocumentUrl(
  publicShareId: string,
  isInvoice: boolean
): string {
  const prefix = isInvoice ? 'inv' : 'q';
  return `${window.location.origin}/${prefix}/${encodeURIComponent(publicShareId)}`;
}

export function buildTelegramShareUrl(url: string, text: string): string {
  return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
}

export function isMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

export function buildMessengerShareUrl(url: string): string {
  if (isMobileDevice()) {
    return `fb-messenger://share/?link=${encodeURIComponent(url)}`;
  }
  return 'https://www.messenger.com/';
}

export function canNativeShareFile(file?: File): boolean {
  if (typeof navigator === 'undefined' || !navigator.share) return false;
  if (!file) return true;
  if (typeof navigator.canShare === 'function') {
    try {
      return navigator.canShare({ files: [file] });
    } catch {
      return false;
    }
  }
  return false;
}
