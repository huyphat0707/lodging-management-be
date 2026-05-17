const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'modules');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else {
      if (fullPath.endsWith('.ts')) {
        results.push(fullPath);
      }
    }
  });
  return results;
}

const files = walk(srcDir);

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  let newContent = content;
  
  const inControllerOrServiceDir = file.includes('/controllers/') || file.includes('/services/');
  const inModuleRootDir = file.endsWith('.module.ts');
  
  if (inControllerOrServiceDir) {
    // Inside controllers/ or services/ we need to adjust paths going to entities and dtos
    newContent = newContent.replace(/from '\.\/entities\/([^']+)'/g, "from '../entities/$1'");
    newContent = newContent.replace(/from '\.\/dto\/([^']+)'/g, "from '../dtos/$1'");
    newContent = newContent.replace(/from '\.\.\/dto\/([^']+)'/g, "from '../dtos/$1'");
    
    // adjust references to other services: from '../rooms/rooms.service' -> '../../rooms/services/rooms.service'
    newContent = newContent.replace(/from '\.\.\/([^\/]+)\/\1\.service'/g, "from '../../$1/services/$1.service'");
    // inside the same module's controller: from '../rooms.service' -> '../services/rooms.service'
    // Do not rewrite cross-module paths like ../../properties/services/...
    newContent = newContent.replace(
      /from '\.\.\/([^\/]+)\.service'/g,
      (match, name) =>
        ['entities', 'dtos', 'controllers', 'services'].includes(name)
          ? match
          : `from '../services/${name}.service'`,
    );
    // some references to other entities: from '../rooms/entities/room.entity' -> '../../rooms/entities/room.entity'
    newContent = newContent.replace(/from '\.\.\/([^\/]+)\/entities\/([^']+)'/g, "from '../../$1/entities/$2'");

  } else if (inModuleRootDir) {
    // Inside module root, adjusting references to services and controllers.
    // Skip entity/dto imports (e.g. ./entities/foo.entity).
    newContent = newContent.replace(
      /from '\.\/([^\/]+)\.service'/g,
      (match, name) => (name === 'entities' || name === 'dtos' ? match : `from './services/${name}.service'`),
    );
    newContent = newContent.replace(
      /from '\.\/([^\/]+)\.controller'/g,
      (match, name) => (name === 'entities' || name === 'dtos' ? match : `from './controllers/${name}.controller'`),
    );
  }

  // specific to services/services.service.ts
  if (file.includes('services/services/services.service.ts')) {
     newContent = newContent.replace(/from '\.\.\/\.\.\/([^\/]+)\/services\/\1\.service'/g, "from '../../$1/services/$1.service'");
  }

  if (content !== newContent) {
    fs.writeFileSync(file, newContent, 'utf8');
    console.log(`Updated ${file}`);
  }
}
