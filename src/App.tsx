import { useState } from "react";

const hasNonAscii = (str: string) => {
  type Result = { char: string; code: number; index: number; around: string };
  const results: Result[] = [];
  const aroundThreashold = 5;
  for (let i = 0; i < str.length; i++) {
    if (str.charCodeAt(i) > 127) {
      const around = str.slice(
        Math.max(0, i - aroundThreashold),
        Math.min(str.length, i + aroundThreashold + 1)
      );
      results.push({ char: str[i], code: str.charCodeAt(i), index: i, around });
    }
  }
  return results;
};
type FileResult = {
  fileName: string;

  results: { char: string; code: number; index: number; around: string }[];
};
function App() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [result, setResult] = useState<FileResult[]>([]);

  const startChecking = async () => {
    const fileArray = files ? Array.from(files) : [];
    const flaggedFiles = [];
    for (const file of fileArray) {
      const content = await file.text();
      const results = hasNonAscii(content);
      flaggedFiles.push({ fileName: file.name, results });
    }
    setResult(flaggedFiles);
  };
  return (
    <div>
      <input type="file" multiple onChange={(e) => setFiles(e.target.files)} />
      <button onClick={startChecking}>Start Checking</button>
      <div>
        {result.map((fileResult) => (
          <div key={fileResult.fileName}>
            <h3>{fileResult.fileName}</h3>
            {fileResult.results.length > 0 ? (
              <ul>
                {fileResult.results.map((res, idx) => (
                  <li key={idx}>
                    Char: "{res.char}" - Around: "...{res.around}..."
                  </li>
                ))}
              </ul>
            ) : (
              <p>No non-ASCII characters found.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
