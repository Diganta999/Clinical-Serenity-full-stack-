const fs = require('fs');
const https = require('https');
const path = require('path');

const screens = [
  { route: 'find-doctor', componentName: 'FindDoctor', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2NhNjZiOThmMjZhNTQ1ZmRhOGFmMWJjNjJjNjQ2ZWE5EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'reminders', componentName: 'Reminders', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2RkOWRkMjYwMGMzNTQ2MjU4MmI0ZTExMTg0YWI2NTUyEgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'pre-call', componentName: 'PreCallRoom', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzIxZjM5ZTI2MDZhOTQyMDVhOGQwOWNhMzIzZTUzYWQ1EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'pharmacy-selection', componentName: 'PharmacySelection', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2UzMDhjNDM0YTMxNzRlYWI4ODM2NWIxNGE5ZWZkMDBlEgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'patient-dashboard', componentName: 'PatientDashboard', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2RmMzgwMGI3NDAwNDQzZDE4ZjBlMThkZDUxOTJhNjk1EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'book-appointment', componentName: 'BookAppointment', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2U4YTVjNTQ3ODQ2ODRjZGFiM2U5ZTA5OGUzMDg5MDM0EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'patient-profile', componentName: 'PatientProfile', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2IxY2Q0MzQ3ZGU2MDQ2ZDg5NTI2ZmEzNjhjYTQwNzk1EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'prescription-management', componentName: 'PrescriptionManagement', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2E3Yzc5MTg4MGZlNTQ2ODFhNDExMzI4MWE5MzA3N2Y0EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'login', componentName: 'Login', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2RjNjQ1MDg3YzkzYTRmNDI5MmIxZDE1NGE2ZTQ0NTQ0EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'doctor-dashboard', componentName: 'DoctorDashboard', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2VkZTAwMmUzNGVhZjQwNDBhN2VlNGYwNzZiMjdkNTg0EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'consultation', componentName: 'Consultation', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2ZjMDMyMmE1OTk5NDQzMGU5OTJiMjFhYTBiMDgzNjM3EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'medical-records', componentName: 'MedicalRecords', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzM1MGEzZTZjZTgwODQyYmZiZmMyZTQ1OGYyOGYxYWM2EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: 'pharmacy-details', componentName: 'PharmacyDetails', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzUyMzM5Y2RlZjUyMzQ2NTQ4YjY5N2ZjY2Q1YWY3MTdhEgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' },
  { route: '', componentName: 'Home', url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sX2YzNmM2YzgzNmU3MjQ3Zjk4N2MyNWVjMjVmYzc4NGM4EgsSBxCFs4CxlBoYAZIBIwoKcHJvamVjdF9pZBIVQhMyMzk3NTA5ODc3MzcwNjU3NjY1&filename=&opi=89354086' }
];

function transformHtmlToJsx(html, componentName) {
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) {
    return null;
  }
  let bodyContent = bodyMatch[1];
  bodyContent = bodyContent.replace(/class=/g, 'className=');
  bodyContent = bodyContent.replace(/for=/g, 'htmlFor=');
  bodyContent = bodyContent.replace(/<!--[\s\S]*?-->/g, '');
  bodyContent = bodyContent.replace(/<input(.*?)>/g, (match, body) => {
    if (body.endsWith('/')) return match;
    return `<input${body} />`;
  });
  bodyContent = bodyContent.replace(/<img(.*?)>/g, (match, body) => {
    if (body.endsWith('/')) return match;
    return `<img${body} />`;
  });
  bodyContent = bodyContent.replace(/<br>/g, '<br />');
  bodyContent = bodyContent.replace(/>([^<]*?)"([^<]*?)</g, '>$1&quot;$2<');
  bodyContent = bodyContent.replace(/style="([^"]*)"/g, (match, styleString) => {
    const styles = styleString.split(';').filter(s => s.trim().length > 0);
    const reactStyles = styles.map(s => {
      const [key, ...values] = s.split(':');
      const value = values.join(':').trim().replace(/"/g, '\\"');
      const camelKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      return `${camelKey}: "${value}"`;
    }).join(', ');
    return `style={{ ${reactStyles} }}`;
  });

  return `export default function ${componentName}() {
  return (
    <main>
      ${bodyContent}
    </main>
  );
}`;
}

async function fetchFromUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => { resolve(data); });
    }).on('error', (err) => { reject(err); });
  });
}

async function processScreens() {
  for (const screen of screens) {
    try {
      console.log(`Fetching ${screen.route}...`);
      const html = await fetchFromUrl(screen.url);
      const jsx = transformHtmlToJsx(html, screen.componentName);
      if (!jsx) {
        console.log(`Failed to process ${screen.route}`);
        continue;
      }
      const dir = path.join(__dirname, 'app', screen.route);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(path.join(dir, 'page.tsx'), jsx);
      console.log(`Saved ${screen.route}/page.tsx`);
    } catch (e) {
      console.error(`Error processing ${screen.route}`, e);
    }
  }
}

processScreens();
