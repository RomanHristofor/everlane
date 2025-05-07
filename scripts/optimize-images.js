import fs from 'fs/promises';
import path from 'path';
import { globby } from 'globby';
import imagemin from 'imagemin';
import mozjpeg from 'imagemin-mozjpeg';
import pngquant from 'imagemin-pngquant';
import webp from 'imagemin-webp';

const IMAGE_DIR = 'public/images';
const CSS_FILES = ['src/styles/tailwind.css']; // Можешь добавить другие CSS/HTML

const optimize = async () => {
  const files = await globby([`${IMAGE_DIR}/**/*.{jpg,jpeg,png}`]);

  // 1. Оптимизация и конвертация
  const optimized = await imagemin(files, {
    destination: IMAGE_DIR,
    plugins: [
      mozjpeg({ quality: 75 }),
      pngquant({ quality: [0.6, 0.8] }),
    ]
  });

  const webpFiles = await imagemin(files, {
    destination: IMAGE_DIR,
    plugins: [webp({ quality: 75 })]
  });

  console.log(`✅ Optimized ${optimized.length} images`);
  console.log(`✅ Converted ${webpFiles.length} images to WebP`);

  // 2. Обновление ссылок в CSS/HTML
  for (const cssFile of CSS_FILES) {
    try {
      let content = await fs.readFile(cssFile, 'utf8');
      let modified = false;

      for (const file of files) {
        const ext = path.extname(file);
        const base = path.basename(file, ext);
        const relativePath = `/public/images/${base}${ext}`;
        const webpPath = `/public/images/${base}.webp`;

        if (content.includes(relativePath)) {
          content = content.replaceAll(relativePath, webpPath);
          modified = true;
        }
      }

      if (modified) {
        await fs.writeFile(cssFile, content, 'utf8');
        console.log(`✏️  Updated image references in ${cssFile}`);
      }
    } catch (err) {
      console.warn(`⚠️ Could not update ${cssFile}:`, err.message);
    }
  }
};

optimize().catch((err) => {
  console.error('❌ Image optimization failed:', err);
  process.exit(1);
});
