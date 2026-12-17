import { useEffect, useRef } from "react";
import type { Produit } from "../../data/products";

export default function Lightbox({ produit, onFermer }: { produit: Produit | null; onFermer: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (produit) ref.current?.showModal();
    else ref.current?.close();
  }, [produit]);

  return (
    <dialog ref={ref} onClose={onFermer} onClick={onFermer} className="m-auto w-[min(92vw,40rem)] bg-pierre p-4 backdrop:bg-encre/80">
      {produit && (
        <>
          <img src={produit.image} alt={produit.nom} className="w-full" />
          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="font-titre text-2xl">{produit.nom}</p>
            <button type="button" className="border-b border-encre">Fermer</button>
          </div>
        </>
      )}
    </dialog>
  );
}
