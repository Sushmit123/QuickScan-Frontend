import { useEffect, useRef } from "react";
import Quagga from "@ericblade/quagga2";

export default function BarcodeScanner({ onDetected }) {
  const scannerRef = useRef(null);
  const lastScannedRef = useRef(null);
  const handlerRef = useRef(null);

  useEffect(() => {
    if (!scannerRef.current) return;

    let mounted = true;

    const initScanner = async () => {
      try {
        await Quagga.init({
          inputStream: {
            type: "LiveStream",
            target: scannerRef.current,
            constraints: {
              facingMode: "environment",
            },
          },
          decoder: {
            readers: ["ean_reader", "code_128_reader"],
          },
          locate: true,
        });

        if (!mounted) return;

        await Quagga.start();
      } catch (error) {
        console.error("Quagga2 init error:", error);
      }
    };

    initScanner();

    handlerRef.current = (data) => {
      const code = data?.codeResult?.code;
      if (!code) return;

      if (
        !lastScannedRef.current ||
        lastScannedRef.current.code !== code ||
        Date.now() - lastScannedRef.current.time > 2000
      ) {
        lastScannedRef.current = { code, time: Date.now() };
        onDetected(code);
      }
    };

    Quagga.onDetected(handlerRef.current);

    return async () => {
      mounted = false;

      try {
        if (handlerRef.current) {
          Quagga.offDetected(handlerRef.current);
        }

        await Quagga.stop();
        await Quagga.CameraAccess.release();

        console.log("✅ Camera released");
      } catch (error) {
        console.warn("Camera cleanup error:", error);
      }
    };
  }, [onDetected]);

  return (
    <div className="w-full space-y-4">
      <div className="relative overflow-hidden rounded-xl border-4 border-blue-500 bg-black shadow-2xl h-96">
        <div ref={scannerRef} className="w-full h-full bg-gray-900" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="absolute h-80 w-80 border-2 border-green-400 opacity-70">
            <div className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-green-400"></div>
            <div className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-green-400"></div>
            <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-green-400"></div>
            <div className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-green-400"></div>
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-blue-50 p-4 text-center">
        <p className="text-sm font-medium text-blue-900">
          📸 Position barcode in the frame
        </p>
        <p className="text-xs text-blue-700 mt-1">
          Camera runs only on Billing page
        </p>
      </div>
    </div>
  );
}
