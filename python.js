import { PythonShell } from 'python-shell'

export default class python {
  constructor(pythonDir) {
    PythonShell.defaultOptions = {
      mode: 'text',
      pythonPath: `${pythonDir}/python.exe`,
      scriptPath: `${__dirname}`,
    };
  }

  decompile(dir,callback) {
    PythonShell.run('decompiler.py', { args: [ '-s', dir, '-d' , `${dir}/decompiled` ] }, (err, results) => {
      if (err) throw err;
      callback(err, results)
    });
  }

  compile(file, callback) {
    // ..\Pythontest\python.exe -O -m py_compile ~\AppData\Local\Temp\mcc_orangeboxremover\decompiled\mc_injections.py
    PythonShell.run('compile.py', { args: [ file ] }, (err, results) => {
      if (err) throw err;
      callback(err, results)
    });
  }

  validPythonPath() {
    const version = PythonShell.getVersionSync(PythonShell.defaultOptions.pythonPath)
    const match = version.match(/[3.7.0]/g)
    if (match === false) {
      return false
    }
    return match[0] == '3' && match[2] == '7' && match[4] == '0'
  }
}
