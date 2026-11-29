/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // الخط المستخدم في التصميم
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: "#0a65cc", // الأزرق الرئيسي
          dark: "#0851a3",
          light: "#7eade2ff", // الخلفية الفاتحة جداً للأيقونات
        },
        secondary: {
          DEFAULT: "#ff920cff", // البرتقالي (للأزرار الثانوية أو التنبيهات)
          light: "#e1b76eff",
        },
        text: {
          DEFAULT: "#020409ff", // الأسود الرئيسي للنصوص
          secondary: "#131d29ff", // الرمادي للنصوص الفرعية
          muted: "#3b4c60ff", // الرمادي الفاتح للتفاصيل الصغيرة
        },
        border: {
          DEFAULT: "#ccd4ecff", // لون الحدود (Borders)
          light: "#cedaf4ff",
        },
        background: {
          light: "#f1f2f4", // خلفية الصفحة الرمادية الفاتحة
          muted: "#f6fbfc", // خلفية قسم الدخول
        },
        success: "#40c91d", // الأخضر
        danger: "#ff4f4f",  // الأحمر
      },
      boxShadow: {
        'card': '0px 12px 48px rgba(0, 44, 109, 0.1)',
        'card-hover': '0px 24px 60px rgba(0, 44, 109, 0.15)',
      }
    },
  },
  plugins: [
    // 3D Transforms
    function ({ addUtilities }) {
      addUtilities({
        '.perspective-1000': {
          'perspective': '1000px',
        },
        '.transform-style-3d': {
          'transform-style': 'preserve-3d',
        },
        '.backface-hidden': {
          'backface-visibility': 'hidden',
        },
        '.rotate-y-180': {
          'transform': 'rotateY(180deg)',
        },
      })
    }
  ],
}