import type { ReactNode } from 'react';

interface ILayoutProps {
  children: ReactNode;
}

// The card of the page with the title and the text. The content goes inside as children
function Layout({ children }: ILayoutProps) {
  return (
    <main className="card">
      <h1 className="card__title">This is a technical proof</h1>
      <p className="card__text">
        Lorem ipsum dolor sit amet consectetur adipiscing, elit mus primis nec inceptos. Lacinia habitasse
        arcu molestie maecenas cursus quam nunc, hendrerit posuere augue fames dictumst placerat porttitor,
        dis mi pharetra vestibulum venenatis phasellus.
      </p>

      {children}
    </main>
  );
}

export default Layout;
