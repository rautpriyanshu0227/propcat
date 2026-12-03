export const PROPCAT_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-04_at_2.12.08_AM__1__f072e2a2.jpeg';

interface PropCatLogoProps {
  showTagline?: boolean;
  className?: string;
}

export function PropCatLogo({ showTagline = true, className = '' }: PropCatLogoProps) {
  return (
    <div className={`group inline-flex items-center gap-3 shrink-0 ${className}`}>
      <div className="logo-avatar-frame w-11 h-11 rounded-xl overflow-hidden bg-[#FFFBF0] border border-[#E86A92]/35 shadow-sm shrink-0 transition-all duration-200">
        <img
          src={PROPCAT_LOGO_SRC}
          alt="PropCat logo"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-display text-[19px] font-semibold tracking-tight text-[#4A2F27] whitespace-nowrap">
          PropCat
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-[#7A564B] whitespace-nowrap mt-1">
            See Beyond the Property
          </span>
        )}
      </div>
    </div>
  );
}
