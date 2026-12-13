const sharp = require('sharp')
const fs = require('node:fs')
async function generate() {
  const dir = 'public/images'
  for (const file of fs.readdirSync(dir).filter(name => name.endsWith('.jpg'))) {
    for (const width of [480, 960, 1440]) {
      await sharp(dir+'/'+file).rotate().resize({width,withoutEnlargement:true})
        .webp({quality:80}).toFile(dir+'/'+file.replace('.jpg','-'+width+'.webp'))
    }
  }
}
generate().catch(error => {console.error(error);process.exitCode=1})
