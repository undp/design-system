import preview from "#.storybook/preview";
import React from "react";
import { Canvas, Anchor } from "@storybook/addon-docs/blocks";
import { Logo } from "./Logo";
import logo from "../../assets/images/undp-logo-blue.svg";
import logowhite from "../../assets/images/undp-logo-white.svg";
import pnud from "../../assets/images/pnud-logo-blue.svg";
import pnudwhite from "../../assets/images/pnud-logo-white.svg";

const meta = preview.meta({
  title: "Foundation/Logos",
  component: Logo,

  parameters: {
    args: {
      src: logo,
      alt: "UNDP Logo",
    },
    backgrounds: {
      values: [
        { name: "white", value: "#fff" },
        { name: "gray", value: "#A9B1B7" },
      ],
    },
    docs: {
      page: () => (
        <section>
          <h1>UNDP Logos</h1>
          <p>
            The UNDP logo is a keystone element of the identity and is used to
            represent the entire organization.
          </p>

          <h3>Overview</h3>
          <p>
            The UNDP logo is the combination, in one fixed-size relationship, of
            the United Nations emblem and the letters “UNDP/PNUD”. The UNDP logo
            is the keystone element of the identity program and should be used
            to represent the entire organization.
          </p>

          <h3>When to use:</h3>
          <ul>
            <li>To promote business.</li>
            <li>To create an identity for the organization.</li>
          </ul>

          <h3>Formatting</h3>
          <h4>Default</h4>
          <p>
            There are only two versions of the UNDP logo: PNUD
            (French/Spanish/Portuguese) and UNDP (English and all other
            languages). Within the design system, the logo is used in the header
            and footer components. The logo is available in blue or white.
          </p>

          <h3>Content</h3>
          <p>
            A well-established and consistently presented identity is a very
            valuable asset. To protect and strengthen the trademark status of
            the logo, the approved versions must not be altered, modified,
            changed, or added to in any way.
          </p>

          <h3>Behaviors</h3>
          <h4>States</h4>
          <p>
            The UNDP and PNUD logos are available in blue or white and used as
            per the page background.
          </p>

          <h4>1. PNUD logo - Blue </h4>
          <p>
            CDN:{" "}
            <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/pnud-logo-blue.svg">
              https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/pnud-logo-blue.svg
            </a>
          </p>

          <Canvas of={PNUDLogoBlue.input} />

          <h4>2. PNUD logo - White</h4>
          <p>
            CDN:{" "}
            <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/pnud-logo-white.svg">
              https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/pnud-logo-white.svg
            </a>
          </p>

          <Canvas of={PNUDLogoWhite.input} />

          <h4>3. UNDP Logo - Blue</h4>
          <p>
            CDN:{" "}
            <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/undp-logo-blue.svg">
              https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/undp-logo-blue.svg
            </a>
          </p>

          <Canvas of={UNDPLogoBlue.input} />

          <h4>4. UNDP Logo - White</h4>
          <p>
            CDN:{" "}
            <a href="https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/undp-logo-white.svg">
              https://cdn.jsdelivr.net/npm/@undp/design-system-assets/images/undp-logo-white.svg
            </a>
          </p>

          <Canvas of={UNDPLogoWhite.input} />

          <h3>Interactions</h3>
          <p>
            By clicking on the logo, the user should be directed to the
            homepage.
          </p>
        </section>
      ),
    },
  },

  globals: {
    backgrounds: {
      value: "white",
    },
  },
});

export const PNUDLogoBlue = meta.story({
  args: {
    src: pnud,
    alt: "PNUD Logo - Blue",
  },
  argTypes: {
    src: { table: { disable: true } },
    alt: { table: { disable: true } },
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: "100%",
      },
    },
  },
});

export const PNUDLogoWhite = meta.story({
  args: {
    src: pnudwhite,
    alt: "PNUD Logo - White",
    colorTheme: "dark",
  },
  argTypes: {
    src: { table: { disable: true } },
    alt: { table: { disable: true } },
    colorTheme: { table: { disable: true }, control: { disable: true } }, // hide control
  },
  parameters: {
    // backgrounds: { default: 'gray' },
    docs: {
      story: {
        inline: false,
        iframeHeight: "100%",
      },
    },
  },
});

export const UNDPLogoBlue = meta.story({
  args: {
    src: logo,
    alt: "UNDP Logo - Blue",
  },
  argTypes: {
    src: { table: { disable: true } },
    alt: { table: { disable: true } },
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: "100%",
      },
    },
  },
});

export const UNDPLogoWhite = meta.story({
  args: {
    src: logowhite,
    alt: "UNDP Logo - White",
    colorTheme: "dark",
  },
  argTypes: {
    src: { table: { disable: true } },
    alt: { table: { disable: true } },
    colorTheme: { table: { disable: true }, control: { disable: true } }, // hide control
  },
  parameters: {
    // backgrounds: { default: 'gray' },
    docs: {
      story: {
        inline: false,
        iframeHeight: "100%",
      },
    },
  },
});
