import { lazy, Suspense, useEffect } from 'react';
import { Router, Route, Switch, Redirect, useLocation } from 'wouter';
import { Home } from '@/pages/Home';
import { Programme } from '@/pages/Programme';
import { PrivacyPolicy } from '@/pages/Privacy';
import { NotFound } from '@/pages/NotFound';

// The glyph reference sheet keeps the previous site's stylesheet; both load only when it is visited.
const Glyphs = lazy(() => import('@/pages/Glyphs').then(m => ({ default: m.Glyphs })));

const routerBase = import.meta.env.BASE_URL.replace(/\/+$/, '');

// wouter does not restore scroll on navigation. Start each route at the top,
// or at the section named in the hash (e.g. /#book from a programme page).
function ScrollOnNavigate() {
  const [location] = useLocation();
  useEffect(() => {
    const land = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id && document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
      else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    land();
    if (!window.location.hash) return;
    // Headlines are fitted to their columns once the fonts arrive, which can move a section
    // after the first landing. Land again then, unless the visitor has already moved on.
    let live = true;
    const stop = () => { live = false; };
    const moves = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    moves.forEach(type => window.addEventListener(type, stop, { once: true, passive: true }));
    document.fonts?.ready.then(() => requestAnimationFrame(() => { if (live) land(); }));
    return () => { stop(); moves.forEach(type => window.removeEventListener(type, stop)); };
  }, [location]);
  return null;
}

export default function App() {
  return (
    <Router base={routerBase}>
      <ScrollOnNavigate />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/work/:slug" component={Programme} />
        <Route path="/privacy" component={PrivacyPolicy} />
        <Route path="/glyphs"><Suspense fallback={null}><Glyphs /></Suspense></Route>
        {/* Old pages: work moved to the line-up and its programmes; the rest was retired. */}
        <Route path="/our-work"><Redirect to="/#work" replace /></Route>
        <Route path="/peace-of-mind"><Redirect to="/#how" replace /></Route>
        <Route path="/local-growth"><Redirect to="/" replace /></Route>
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}
