import type { Preview } from "@storybook/nextjs-vite";
import { AuthProvider } from "../src/lib/auth-context";
import { ActivityProvider } from "../src/lib/activity-context";
import "../src/app/globals.css";
import "./storybook.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    // Sebagian komponen (mis. ArticleCard) membaca konteks akun/aktivitas.
    // Di Storybook tidak ada sesi masuk, jadi keadaannya "belum masuk" —
    // sama seperti pembaca umum di situs.
    (Story) => (
      <AuthProvider>
        <ActivityProvider>
          <Story />
        </ActivityProvider>
      </AuthProvider>
    ),
  ],
};

export default preview;
