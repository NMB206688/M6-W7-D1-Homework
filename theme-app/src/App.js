import styled from "styled-components";
import theme from "styled-theming";
import DarkThemeProvider from "./DarkThemeProvider";
import DarkThemeToggle from "./DarkThemeToggle";

/* ===== THEME TOKENS (based on theme.mode) ===== */
const bodyBg = theme("mode", {
  light: "#ffffff",
  dark: "#2f3136", // dark gray body like the screenshot
});

const bodyText = theme("mode", {
  light: "#111111",
  dark: "#f3f4f6",
});

const headerBg = theme("mode", {
  light: "#111111",   // black top bar in light mode (like screenshot)
  dark: "#e5e7eb",    // light gray top bar in dark mode
});

const headerText = theme("mode", {
  light: "#ffffff",
  dark: "#111111",
});

const subMuted = theme("mode", {
  light: "#444",
  dark: "#d1d5db",
});

/* ===== LAYOUT ===== */
const Shell = styled.div`
  min-height: 100vh;
  background: ${bodyBg};
  color: ${bodyText};
  transition: background 0.2s ease, color 0.2s ease;
`;

const Header = styled.header`
  height: 48px;
  background: ${headerBg};
  color: ${headerText};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid rgba(0,0,0,0.12);
`;

const Brand = styled.h1`
  margin: 0;
  font-size: 20px; /* small title on the left like screenshot */
  font-weight: 700;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
`;

const Main = styled.main`
  /* fill remaining height below the header and center the content */
  min-height: calc(100vh - 48px);
  display: grid;
  place-items: center;
  padding: 24px;
`;

const CenterBlock = styled.div`
  text-align: center;
`;

const Welcome = styled.h2`
  margin: 0;
  font-size: 55px;
  font-weight: 700;
`;

const Tag = styled.p`
  margin: 8px 0 0;
  font-size: 35px;
  color: ${subMuted};
`;

/* ===== APP ===== */
export default function App() {
  return (
    <DarkThemeProvider>
      <Shell>
        <Header>
          <Brand>Theme App</Brand>
          <HeaderRight>
            <DarkThemeToggle />
          </HeaderRight>
        </Header>

        <Main>
          <CenterBlock>
            <Welcome>Welcome!</Welcome>
            <Tag>Full Stack Web Development</Tag>
          </CenterBlock>
        </Main>
      </Shell>
    </DarkThemeProvider>
  );
}
