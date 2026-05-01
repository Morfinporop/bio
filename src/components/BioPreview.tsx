import { ProfileData, LinkData, SocialLink, ThemeSettings } from '@/lib/api';
import { getSocialIcon } from '@/lib/socialIcons';

interface BioPreviewProps {
  profile: ProfileData;
  username: string;
  links: LinkData[];
  socials: SocialLink[];
  theme: ThemeSettings;
}

export function BioPreview({ profile, username, links, socials, theme }: BioPreviewProps) {
  const spacing = theme.spacing === 'compact' ? 'gap-2' : theme.spacing === 'relaxed' ? 'gap-6' : 'gap-4';
  
  const getBackground = () => {
    if (theme.bg_type === 'image' && theme.bg_image_url) {
      return { backgroundImage: `url(${theme.bg_image_url})`, backgroundSize: 'cover', backgroundPosition: 'center' };
    }
    if (theme.bg_type === 'gradient') return { background: theme.bg_gradient };
    return { backgroundColor: theme.bg_color };
  };

  const getButtonStyle = () => {
    const base = `w-full text-center py-3 transition-all duration-300 cursor-pointer`;
    const radius = `rounded-[${theme.button_radius}px]`;
    
    if (theme.button_style === 'glass') {
      return `${base} ${radius} bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/15 hover:border-green-500/40`;
    }
    if (theme.button_style === 'solid') {
      return `${base} ${radius} bg-green-500 text-black font-medium hover:bg-green-400`;
    }
    if (theme.button_style === 'outline') {
      return `${base} ${radius} border-2 border-white/30 text-white hover:border-green-500 hover:bg-green-500/10`;
    }
    return `${base} ${radius} text-gray-300 hover:text-white hover:bg-white/5`;
  };

  const getCardStyle = () => {
    const borderRadius = theme.card_border_radius;
    const blur = theme.card_blur;
    const opacity = theme.card_opacity;
    const glow = theme.card_glow ? 'shadow-[0_0_30px_rgba(34,197,94,0.15)]' : '';
    
    return {
      borderRadius: `${borderRadius}px`,
      backdropFilter: `blur(${blur}px)`,
      backgroundColor: `rgba(255,255,255,${opacity})`,
      border: '1px solid rgba(255,255,255,0.1)',
      boxShadow: theme.card_shadow === 'none' ? 'none' : `var(--tw-shadow-${theme.card_shadow})`,
      className: glow
    };
  };

  const cardStyle = getCardStyle();

  return (
    <div className="min-h-full w-full relative bio-preview" style={getBackground()}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black" style={{ opacity: theme.bg_overlay_opacity }} />
      
      {/* Custom CSS */}
      {theme.custom_css && (
        <style dangerouslySetInnerHTML={{ __html: `.bio-preview { ${theme.custom_css} }` }} />
      )}

      {/* Content */}
      <div className={`relative z-10 max-w-md mx-auto px-6 py-12 flex flex-col ${spacing}`}>
        {/* Avatar & Info */}
        <div
          style={cardStyle}
          className={`p-6 flex flex-col items-center text-center ${cardStyle.className}`}
        >
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.display_name || username}
              className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-white/20"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500/30 to-green-700/30 border-2 border-green-500/30 flex items-center justify-center mb-4">
              <svg className="w-12 h-12 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          )}
          
          <h1 className="text-xl font-bold text-white mb-1">
            {profile.display_name || username}
          </h1>
          
          <p className="text-sm text-gray-400 mb-3">@{username}</p>
          
          {profile.bio && (
            <p className="text-sm text-gray-300 leading-relaxed">{profile.bio}</p>
          )}
        </div>

        {/* Links */}
        {links.filter(l => l.is_active).length > 0 && (
          <div className={`flex flex-col ${spacing}`}>
            {links.filter(l => l.is_active).map(link => (
              <div
                key={link.id}
                className={getButtonStyle()}
                style={{ borderRadius: `${theme.button_radius}px` }}
              >
                <div className="flex items-center justify-center gap-3">
                  {link.icon && (
                    <span className="text-lg">{link.icon}</span>
                  )}
                  <span className="font-medium">{link.title}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Social Links */}
        {socials.length > 0 && (
          <div
            style={cardStyle}
            className={`p-4 ${cardStyle.className}`}
          >
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {socials.map(social => (
                <div
                  key={social.id}
                  className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-green-500/40 transition-all cursor-pointer"
                  title={social.platform}
                >
                  {getSocialIcon(social.platform)}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-4">
          <p className="text-xs text-gray-600">
            Made with <span className="text-green-500">BioLink</span>
          </p>
        </div>
      </div>
    </div>
  );
}
