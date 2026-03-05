import { useState } from "react";
import reactLogo from "./assets/react.svg";
import telegramBotLogo from "./assets/telegram.svg";
import pythonLogo from "./assets/python.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a
          href="https://www.google.com/search?q=telegram+bot+apis&sca_esv=286534660d0b6d5d&sxsrf=ANbL-n7K-v65HlQNhayZ5iDEgABLTTMULA%3A1772736982546&source=hp&ei=1tGpacfNH4a60PEP1OGkuAM&iflsig=AFdpzrgAAAAAaanf5rInxA0W3P-c9fo9lggWBaPzd5xb&oq=telegram+bot+a&gs_lp=Egdnd3Mtd2l6Ig50ZWxlZ3JhbSBib3QgYSoCCAAyChAjGIAEGCcYigUyBRAAGIAEMgUQABiABDIFEAAYgAQyChAAGIAEGBQYhwIyBRAAGIAEMgUQABiABDIKEAAYgAQYFBiHAjIFEAAYgAQyBRAAGIAESJodUABYvhdwA3gAkAEAmAFgoAHMCaoBAjE3uAEDyAEA-AEBmAIUoAL8CcICBBAjGCfCAgoQABiABBhDGIoFwgIQEAAYgAQYsQMYQxiDARiKBcICDRAAGIAEGLEDGEMYigXCAg4QLhiABBixAxjRAxjHAcICCxAAGIAEGJECGIoFwgINEAAYgAQYsQMYFBiHAsICEBAAGIAEGLEDGIMBGBQYhwKYAwCSBwIyMKAHrYUBsgcCMTe4B_IJwgcGMi4xNy4xyAcjgAgA&sclient=gws-wiz"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={telegramBotLogo}
            className="logo logo-telegram"
            alt="Telegram Bot logo"
          />
        </a>
        <a href="https://www.python.org" target="_blank" rel="noreferrer">
          <img
            src={pythonLogo}
            className="logo logo-python"
            alt="Python logo"
          />
        </a>
        <a href="https://react.dev" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Telegram Bot Python + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">Click on the logos to learn more</p>
    </>
  );
}

export default App;
