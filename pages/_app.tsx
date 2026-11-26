import { CatalogProvider } from "../lib/catalog-source";
import { Access } from "../components/Access";
import type { AppProps } from "next/app";
import { Provider } from "../lib/shop";
import { Frame } from "../components/Store";
import "../styles/base.css";
import "../styles/pages.css";
export default function App({ Component, pageProps }: AppProps) {
  return (
    <CatalogProvider>
      <Provider>
        <Frame>
          <Access>
            <Component {...pageProps} />
          </Access>
        </Frame>
      </Provider>
    </CatalogProvider>
  );
}
