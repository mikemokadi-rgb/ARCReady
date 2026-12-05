import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function NotFoundPage() {
  return (
    <article className="page">
      <Seo
        title="Page not found | ARCReady"
        description="This address is not on the ARCReady website."
        path="/404"
        noindex
      />
      <div className="container prose">
        <p className="eyebrow">404</p>
        <h1>This page is not on the site.</h1>
        <p>The address may be old. You can go back to the home page, or open the ITGC Health Check.</p>
        <p>
          <Link to="/">Back to the home page</Link>
        </p>
        <p>
          <a href="https://arcready-itgc.vercel.app" target="_blank" rel="noopener noreferrer">
            Open the ITGC Health Check
          </a>
        </p>
      </div>
    </article>
  );
}
