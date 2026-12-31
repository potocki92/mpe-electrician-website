export async function renderPage(file: File, pageNumber: number) {
  if (file.size > 32 * 1024 * 1024) throw Error("Limit pliku PDF to 32 MB.");
  const pdf = await import("pdfjs-dist/legacy/build/pdf.mjs");
  pdf.GlobalWorkerOptions.workerSrc = "/plan-worker-5.4.624.mjs";
  const task = pdf.getDocument({
    data: await file.arrayBuffer(),
    isEvalSupported: false,
    stopAtErrors: true,
  });
  try {
    const doc = await task.promise.catch(() => {
      throw Error("Sprawdź, czy PDF jest poprawny i nie ma hasła.");
    });
    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1 ||
      pageNumber > doc.numPages
    )
      throw Error(
        "Liczba stron PDF: " + doc.numPages + ". Wybierz właściwy numer.",
      );
    const page = await doc.getPage(pageNumber);
    const { width, height } = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({
      scale: Math.min(
        3400 / Math.max(width, height),
        Math.sqrt(8000000 / (width * height)),
      ),
    });
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    try {
      await page.render({ canvas, viewport }).promise;
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.94),
      );
      if (!blob) throw Error("Nie udało się odczytać strony.");
      return new File([blob], "plan.jpg", { type: "image/jpeg" });
    } finally {
      canvas.width = canvas.height = 0;
    }
  } finally {
    await task.destroy();
  }
}
