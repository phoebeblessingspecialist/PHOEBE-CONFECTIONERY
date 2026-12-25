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
            <div className="overflow-hidden rounded-sm border border-[#EED0DA] bg-white p-2">
              <iframe
                title="Sponsored banner advertisement"
                srcDoc={BANNER_IFRAME_SRCDOC}
                width={160}
                height={300}
                loading="lazy"
                sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer"
                className="block border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
