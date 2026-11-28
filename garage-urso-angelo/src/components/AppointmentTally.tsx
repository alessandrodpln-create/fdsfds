import { useEffect } from "react";

const EMBED_SCRIPT = "https://tally.so/widgets/embed.js";

export function AppointmentTally() {
  useEffect(() => {
    const tallyWindow = window as Window & { Tally?: { loadEmbeds: () => void } };
    const initialize = () => {
      if (tallyWindow.Tally) {
        tallyWindow.Tally.loadEmbeds();
      } else {
        document.querySelectorAll<HTMLIFrameElement>("iframe[data-tally-src]:not([src])").forEach((iframe) => {
          const source = iframe.dataset["tallySrc"];
          if (source) iframe.src = source;
        });
      }
    };

    if (tallyWindow.Tally) {
      initialize();
      return;
    }

    let script = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = EMBED_SCRIPT;
      script.async = true;
      script.addEventListener("load", initialize);
      script.addEventListener("error", initialize);
      document.body.appendChild(script);
    } else {
      script.addEventListener("load", initialize);
      script.addEventListener("error", initialize);
      initialize();
    }

    return () => {
      script.removeEventListener("load", initialize);
      script.removeEventListener("error", initialize);
    };
  }, []);

  return (
    <div
      id="rendez-vous"
      aria-label="Formulaire de demande de rendez-vous"
      className="scroll-mt-36 overflow-hidden rounded-lg border border-primary/40 border-t-2 border-t-primary bg-card p-5 sm:p-8"
    >
      <iframe
        data-tally-src="https://tally.so/embed/9NQ2pY?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
        loading="lazy"
        width="100%"
        height="966"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        title="Demande de rendez-vous - Garage Urso Angelo"
        className="block w-full border-0"
      />
    </div>
  );
}