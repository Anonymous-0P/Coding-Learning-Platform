import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import axios from 'axios';

const CodeEditor = ({ language = 'html', initialCode = '' }) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [pyodide, setPyodide] = useState(null);
  const iframeRef = useRef(null); // unique iframe per editor

  // Load Pyodide for Python once
  useEffect(() => {
    if (language === 'python' && !pyodide) {
      const loadPyodideScript = async () => {
        if (!window.loadPyodide) {
          const script = document.createElement('script');
          script.src = "https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js";
          script.onload = async () => {
            const py = await window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.23.4/full/" });
            setPyodide(py);
          };
          document.body.appendChild(script);
        } else {
          const py = await window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.23.4/full/" });
          setPyodide(py);
        }
      };
      loadPyodideScript();
    }
  }, [language, pyodide]);

  const runCode = async () => {
    setOutput(""); // Clear previous output
    try {
      if (language === 'html') {
        if (iframeRef.current) {
          iframeRef.current.srcdoc = code;
        }
      } else if (language === 'python') {
        if (!pyodide) {
          setOutput("Python runtime is still loading...");
          return;
        }
        try {
          const result = await pyodide.runPythonAsync(code);
          setOutput(String(result));
        } catch (err) {
          setOutput(err.message);
        }
      } else if (language === 'c') {
        try {
          const response = await axios.post('https://api.jdoodle.com/v1/execute', {
            script: code,
            language: 'c',
            versionIndex: '0',
            clientId: 'YOUR_CLIENT_ID',        // Replace with JDoodle clientId
            clientSecret: 'YOUR_CLIENT_SECRET' // Replace with JDoodle clientSecret
          });
          setOutput(response.data.output);
        } catch (err) {
          setOutput(`C Execution Error: ${err.message}`);
        }
      }
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  return (
    <div className="code-editor-container">
      <Editor
        height="300px"
        language={language === 'c' ? 'cpp' : language}
        value={code}
        onChange={(value) => setCode(value)}
        theme="vs-dark"
      />

      <button
        className="run-btn"
        onClick={runCode}
        disabled={language === 'python' && !pyodide}
      >
        {language === 'python' && !pyodide ? 'Loading Python...' : 'Run Code'}
      </button>

      {/* Output / Preview */}
      {language === 'html' ? (
        <div className="html-preview-container">
          <strong>Live Preview:</strong>
          <iframe
            ref={iframeRef}
            title="HTML Preview"
            style={{
              width: '100%',
              height: '300px',
              border: '1px solid #ccc',
              marginTop: '10px',
              borderRadius: '5px'
            }}
          />
        </div>
      ) : (
        <div className="output">
          <strong>Output / Errors:</strong>
          <pre>{output}</pre>
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
