import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

const NATIVE_AD_SCRIPT_URL = 'https://bicea.org/21/d92126ab29447755e00fde4c116f0317';
const NATIVE_AD_CONTAINER_ID = 'container-d92126ab29447755e00fde4c116f0317';
const DIRECT_SPONSORED_URL = 'https://arwf.org/4/dfaf29c1997d0798f64fb069d91ffd52';

const BANNER_IFRAME_SRCDOC = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '402ddbfc25418827413c7e164eb66eab',
        'format' : 'iframe',
        'height' : 300,
        'width' : 160,
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bicea.org/22/402ddbfc25418827413c7e164eb66eab"></script>
  </body>
</html>`;

type SponsoredBannerFrameProps = {
  title: string;
};

function SponsoredBannerFrame({ title }: SponsoredBannerFrameProps) {
  return (
    <div className="overflow-hidden rounded-sm border border-[#EED0DA] bg-white p-2">
      <iframe
        title={title}
        srcDoc={BANNER_IFRAME_SRCDOC}
        width={160}
        height={300}
        loading="lazy"
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="no-referrer"
        className="block border-0"
      />
    </div>
  );
}

type SponsoredBannerStripProps = {
  placementLabel: string;
  linkLabel: string;
  background?: 'blush' | 'white';
};

export function SponsoredBannerStrip({
  placementLabel,
  linkLabel,
  background = 'blush',
}: SponsoredBannerStripProps) {
  const bgClass = background === 'white' ? 'bg-white' : 'bg-[#FFF7F9]';

  return (
    <aside
      aria-label={`Sponsored content — ${placementLabel}`}
      className={`border-b border-[#EED0DA] ${bgClass} py-10`}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-sm border border-[#EED0DA] bg-white/80 p-6 sm:flex-row">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="text-xs font-medium tracking-[0.12em] text-[#876371] uppercase">
              Sponsored
            </p>
            <p className="mt-1.5 max-w-md text-sm leading-[1.6] text-[#6B4A57]">
              Support Phoebe Confectionery by exploring curated partner offers alongside our custom cake gallery.
            </p>
            <a
              href={DIRECT_SPONSORED_URL}
              target="_blank"
              rel="noopener noreferrer sponsored nofollow"
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#EED0DA] bg-[#FFF7F9] px-4 py-2 text-xs font-medium text-[#B83B6A] transition-colors hover:border-[#C23B6B] hover:text-[#A32D58]"
            >
              <span>{linkLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="shrink-0">
            <SponsoredBannerFrame title={`Sponsored banner advertisement — ${placementLabel}`} />
          </div>
        </div>
      </div>
    </aside>
  );
}

export function SponsoredSection() {
  const nativeHostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = nativeHostRef.current;
    if (!host) return;

    const existing = document.querySelector(`script[src="${NATIVE_AD_SCRIPT_URL}"]`);
    if (existing) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = NATIVE_AD_SCRIPT_URL;
    host.appendChild(script);
  }, []);

  return (
    <section
      aria-label="Sponsored advertisements"
      className="border-t border-[#EED0DA] bg-[#FFF7F9] py-12"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium tracking-[0.12em] text-[#876371] uppercase">
            Sponsored
          </p>
          <a
            href={DIRECT_SPONSORED_URL}
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#B83B6A] underline decoration-[#EED0DA] underline-offset-4 transition-colors hover:text-[#A32D58] hover:decoration-[#A32D58]"
          >
            <span>Visit Partner Link</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-h-[120px] rounded-sm border border-[#EED0DA] bg-white p-4 lg:col-span-9">
            <div ref={nativeHostRef} className="w-full overflow-hidden">
              <div id={NATIVE_AD_CONTAINER_ID} />
            </div>
          </div>

          <div className="flex justify-center lg:col-span-3 lg:justify-end">
            <SponsoredBannerFrame title="Sponsored banner advertisement — Footer" />
          </div>
        </div>
      </div>
    </section>
  );
}
