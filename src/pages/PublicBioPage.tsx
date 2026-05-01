import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { publicApi, PublicProfile } from '@/lib/api';
import { getSocialIcon } from '@/lib/socialIcons';

export function PublicBioPage() {
  const { username } = useParams<{ username: string }>();
  const [data, setData] = useState<PublicProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!username) return;
      try {
        const res = await publicApi.getProfile(username);
        setData(res.data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [username]);

  const handleLinkClick = async (linkId: string, url: string) => {
    if (username) {
      publicApi.trackClick(username, linkId).catch(() => {});
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-green-500/30 border-t-green-500 rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-red-500/10 border-2 border-red-500/30 flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Page Not Found</h1>
          <p className="text-gray-500 mb-6">This bio page doesn't exist or has been removed.</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Go Home
          </a>
        </div>
      </div>
    );
  }

  const { profile, links, socials, theme } = data;
  const spacing = theme.spacing === 'compact' ? 'gap-2' : theme.spacing === 'relaxed' ? 'gap-6' : 'gap-4';
  
  const getBackground = () => {
    if (theme.bg_type === 'image' && theme.bg_image_url) {
      return { backgroundImage: `url(${theme.bg_image_url})`, backgroundSize: 'cover', backgroundPosition: 'center' };
    }
    if (theme.bg_type === 'gradient') return { background: theme.bg_gradient };
    return { backgroundColor: theme.bg_color };
  };

  const getButtonStyle = () => {
    const base = `w-full text-center py-3.5 transition-all duration-300 cursor-pointer select-none`;
    const radius = `rounded-[${theme.button_radius}px]`;
    
    if (theme.button_style === 'glass') {
      return `${base} ${radius} bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/15 hover:border-green-500/40 hover:scale-[1.02] active:scale-[0.98]`;
    }
    if (theme.button_style === 'solid') {
      return `${base} ${radius} bg-green-500 text-black font-medium hover:bg-green-400 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(34,197,94,0.3)]`;
    }
    if (theme.button_style === 'outline') {
      return `${base} ${radius} border-2 border-white/30 text-white hover:border-green-500 hover:bg-green-500/10 hover:scale-[1.02] active:scale-[0.98]`;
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
      boxShadow: theme.card_shadow === 'none' ? 'none' : theme.card_shadow === 'sm' ? '0 1px 2px 0 rgb(0 0 0 / 0.05)' : theme.card_shadow === 'md' ? '0 4px 6px -1px rgb(0 0 0 / 0.1)' : theme.card_shadow === 'lg' ? '0 10px 15px -3px rgb(0 0 0 / 0.3)' : '0 20px 25px -5px rgb(0 0 0 / 0.5)',
      className: glow
    };
  };

  const cardStyle = getCardStyle();

  const getAnimationClass = () => {
    if (theme.animation === 'fade') return 'animate-fadeIn';
    if (theme.animation === 'slide') return 'animate-slideUp';
    if (theme.animation === 'scale') return 'animate-scaleIn';
    return '';
  };

  return (
    <div className="min-h-screen w-full relative bio-page" style={getBackground()}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black" style={{ opacity: theme.bg_overlay_opacity }} />
      
      {/* Custom CSS */}
      {theme.custom_css && (
        <style dangerouslySetInnerHTML={{ __html: `.bio-page { ${theme.custom_css} }` }} />
      )}

      {/* Content */}
      <div className={`relative z-10 max-w-md mx-auto px-6 py-12 flex flex-col ${spacing} ${getAnimationClass()}`}>
        {/* Avatar & Info */}
        <div
          style={cardStyle}
          className={`p-8 flex flex-col items-center text-center ${cardStyle.className}`}
        >
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.display_name || username}
              className="w-28 h-28 rounded-full object-cover mb-5 border-2 border-white/20 shadow-lg"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-green-500/30 to-green-700/30 border-2 border-green-500/30 flex items-center justify-center mb-5 shadow-lg">
              <svg className="w-14 h-14 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          )}
          
          <h1 className="text-2xl font-bold text-white mb-2">
            {profile.display_name || username}
          </h1>
          
          <p className="text-sm text-gray-400 mb-4">@{username}</p>
          
          {profile.bio && (
            <p className="text-sm text-gray-300 leading-relaxed">{profile.bio}</p>
          )}
        </div>

        {/* Links */}
        {links.length > 0 && (
          <div className={`flex flex-col ${spacing}`}>
            {links.map((link, index) => (
              <div
                key={link.id}
                onClick={() => handleLinkClick(link.id, link.url)}
                className={getButtonStyle()}
                style={{
                  borderRadius: `${theme.button_radius}px`,
                  animationDelay: theme.animation !== 'none' ? `${index * 0.05}s` : '0s'
                }}
              >
                <div className="flex items-center justify-center gap-3">
                  {link.icon && <span className="text-xl">{link.icon}</span>}
                  <span className="font-medium text-base">{link.title}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Social Links */}
        {socials.length > 0 && (
          <div
            style={cardStyle}
            className={`p-5 ${cardStyle.className}`}
          >
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {socials.map(social => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:border-green-500/40 hover:scale-110 transition-all"
                  title={social.platform}
                >
                  {getSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-gray-600 mb-1">
            Made with <a href="/" className="text-green-500 hover:text-green-400 transition-colors">BioLink</a>
          </p>
          <p className="text-xs text-gray-700">
            <svg className="w-3 h-3 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {profile.views.toLocaleString()} views
          </p>
        </div>
      </div>
    </div>
  );
}
