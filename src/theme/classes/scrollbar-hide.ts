/**
 * Credits to: https://github.com/reslear/tailwind-scrollbar-hide/tree/main
 */

export default {
  /**
   * Scroll Hide
   */
  ".scrollbar-hide": {
    /* IE and Edge */
    "-ms-overflow-style": "none",
    /* Firefox */
    "scrollbar-width": "none",
    /* Safari and Chrome */
    "&::-webkit-scrollbar": {
      display: "none",
    },
  },
  ".scrollbar-default": {
    /* IE and Edge */
    "-ms-overflow-style": "auto",
    /* Firefox */
    "scrollbar-width": "auto",
    /* Safari and Chrome */
    "&::-webkit-scrollbar": {
      display: "block",
    },


  ".scrollbar::-webkit-scrollbar": {
    "height": "0.25rem",
    "width": "0.5rem",
    "transition": "all 300ms ease-in-out"
  },
  ".scrollbar::-webkit-scrollbar-track": {
    "border-radius": "9999px",
    "background-color": "transparent",
    "transition": "all 300ms ease-in-out"
  },
  ".scrollbar:hover::-webkit-scrollbar-track": {
    "background-color": "var(--background-accent-300)",
    "transition": "all 300ms ease-in-out"
  },
  ".scrollbar::-webkit-scrollbar-thumb": {
    "border-radius": "0.375rem",
    "background-color": "transparent",
    "transition": "all 300ms ease-in-out"
  },
  ".scrollbar:hover::-webkit-scrollbar-thumb": {
    "background-color": "var(--background-accent-500)",
    "transition": "all 300ms ease-in-out"
  },
  ".scrollbar::-webkit-scrollbar-thumb:hover": {
    "background-color": "var(--background-accent-600)",
    "transition": "all 300ms ease-in-out"
  }


  },
};
