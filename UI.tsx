
import React from 'react';

export const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }: any) => {
  const base = "px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-[0.15em] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 active:scale-95";
  const variants: any = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-[0_10px_20px_-5px_rgba(37,99,235,0.4)] hover:shadow-[0_20px_30px_-10px_rgba(37,99,235,0.5)]",
    secondary: "bg-white text-slate-900 border border-slate-200 hover:border-blue-500 hover:text-blue-600 shadow-sm",
    ghost: "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
    danger: "bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100",
    glass: "bg-white/40 backdrop-blur-md border border-white/40 text-slate-800 hover:bg-white/60",
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export const Card = ({ children, title, subtitle, icon: Icon, className = "", footer }: any) => (
  <div className={`group bg-white rounded-[2.5rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 flex flex-col h-full transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-1 ${className}`}>
    {(title || Icon) && (
      <div className="flex items-start justify-between mb-8">
        <div>
          {title && <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2">{title}</h3>}
          {subtitle && <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{subtitle}</p>}
        </div>
        {Icon && (
          <div className="p-4 bg-slate-50 rounded-2xl text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
            <Icon size={24} />
          </div>
        )}
      </div>
    )}
    <div className="flex-1">
      {children}
    </div>
    {footer && (
      <div className="mt-8 pt-8 border-t border-slate-50">
        {footer}
      </div>
    )}
  </div>
);

export const Badge = ({ children, variant = 'info' }: any) => {
  const styles: any = {
    info: 'bg-blue-50 text-blue-600 border-blue-100',
    success: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    danger: 'bg-rose-50 text-rose-600 border-rose-100',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${styles[variant]}`}>
      {children}
    </span>
  );
};
