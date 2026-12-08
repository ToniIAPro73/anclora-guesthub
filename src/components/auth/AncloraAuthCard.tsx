import { AppLogo } from "@/components/AppLogo";

type AncloraAuthCardProps = {
  mode: "login" | "gate" | "admin" | "authenticated" | "config-error";
  title?: string;
  badge?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function AncloraAuthCard({
  mode,
  title,
  badge = "PILOTO CONTROLADO",
  description,
  children,
  footer,
  className = "",
}: AncloraAuthCardProps) {
  return (
    <section className={`auth-card auth-card-${mode} ${className}`} aria-label={title ?? "Acceso a Anclora GuestHub"}>
      <header className="auth-card-header">
        <AppLogo size={50} showName={false} variant="mark" />
        <div className="auth-card-divider" aria-hidden="true" />
        <p className="auth-card-app-name">Anclora GuestHub</p>
        {badge ? <p className="auth-card-badge">{badge}</p> : null}
      </header>

      <div className="auth-card-body">
        {title ? <h1 className="auth-card-title">{title}</h1> : null}
        {description ? <p className="auth-card-description">{description}</p> : null}
        {children}
      </div>

      {footer ? <footer className="auth-card-footer">{footer}</footer> : null}
    </section>
  );
}
