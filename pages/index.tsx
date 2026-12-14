import Head from "next/head";
import { Home } from "@/components/home/Home";

export default function home() {
  return (
    <>
      <Head>
        <title>Krishnakant Mishra | Software Engineer</title>
        <link rel="shortcut icon" href="/favicon.png" />
        <meta name="description" content="Krishnakant Mishra - Software Engineer specializing in Python, AWS, FastAPI, Django, and backend systems." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Krishnakant Mishra | Software Engineer" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://krishnakantmishra.com/" />
        <meta property="og:image" content="/screenshot.png" />
        <meta property="og:description" content="Software Engineer building scalable Python and AWS backend systems." />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@krishnakant_m" />
        <meta name="twitter:title" content="Krishnakant Mishra | Software Engineer" />
        <meta name="twitter:description" content="Software Engineer building scalable Python and AWS backend systems." />
        <meta name="twitter:creator" content="@krishnakant_m" />
        <meta name="twitter:image" content="/screenshot.png" />

      </Head>
      <Home />
    </>
  );
}
