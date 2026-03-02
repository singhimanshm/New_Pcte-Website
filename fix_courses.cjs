const fs = require('fs');
const path = require('path');

const coursesDir = path.join(__dirname, 'client', 'src', 'pages', 'courses');

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);
    arrayOfFiles = arrayOfFiles || [];
    files.forEach(function (file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            arrayOfFiles.push(path.join(dirPath, "/", file));
        }
    });
    return arrayOfFiles;
}

const files = getAllFiles(coursesDir);

const componentsToAdd = [
    { name: 'RecruitersSection', path: 'RecruitersSection' },
    { name: 'WhyChooseUs', path: 'WhyChooseUs' },
    { name: 'HelpSection', path: 'HelpSection' },
    { name: 'FeaturedAlumni', path: 'FeaturedAlumni' }
];

files.forEach(file => {
    if (!file.endsWith('.jsx')) return;

    let content = fs.readFileSync(file, 'utf8');

    // 1. Remove ALL duplicate or existing imports of these components
    componentsToAdd.forEach(comp => {
        const importRegex = new RegExp(`import ${comp.name} from [^;]*;\\n?`, 'g');
        content = content.replace(importRegex, '');
    });

    // 2. Remove any existing tags of these components to start clean
    componentsToAdd.forEach(comp => {
        const tagRegex = new RegExp(`<${comp.name} \\/>\\n?`, 'g');
        content = content.replace(tagRegex, '');
    });

    // Small cleanup of extra newlines that might have been left
    content = content.replace(/\n\s*\n\s*\n/g, '\n\n');

    const relativeDepth = file.split(path.sep).length - coursesDir.split(path.sep).length;
    const baseImportPath = '../'.repeat(relativeDepth + 2) + 'components/';

    // 3. Add clean imports at the top (after React import)
    let imports = '';
    componentsToAdd.forEach(comp => {
        imports += `import ${comp.name} from '${baseImportPath}${comp.path}';\n`;
    });

    if (content.match(/import React[^;]*;/)) {
        content = content.replace(/import React[^;]*;/, (match) => `${match}\n${imports}`);
    } else {
        content = imports + content;
    }

    // 4. Add components before the last closing tag
    const componentsString = `
      <RecruitersSection />
      <WhyChooseUs />
      <FeaturedAlumni />
      <HelpSection />\n`;

    // Find the last section or div and insert before closing
    const lastSectionIndex = content.lastIndexOf('</section>');
    if (lastSectionIndex !== -1) {
        const contentAfterLastSection = content.substring(lastSectionIndex);
        // Look for the next closing tag: </div> or </Fragment> or </> or even just the return end
        let closingIndex = -1;
        if (contentAfterLastSection.includes('</div>')) {
            closingIndex = contentAfterLastSection.indexOf('</div>');
        } else if (contentAfterLastSection.includes('</>')) {
            closingIndex = contentAfterLastSection.indexOf('</>');
        } else if (contentAfterLastSection.includes('</Fragment>')) {
            closingIndex = contentAfterLastSection.indexOf('</Fragment>');
        }

        if (closingIndex !== -1) {
            const insertIndex = lastSectionIndex + closingIndex;
            content = content.substring(0, insertIndex) + componentsString + content.substring(insertIndex);
        }
    }

    fs.writeFileSync(file, content, 'utf8');
    console.log(`Fixed and Updated ${file}`);
});
