import { PythonShell } from 'python-shell'
import rimraf from 'rimraf'
import fs from 'fs'
import path from 'path'

export default class python {
  constructor(pythonDir) {
    PythonShell.defaultOptions = {
      mode: 'text',
      pythonPath: path.join(pythonDir, 'python.exe'),
      scriptPath: path.join(__dirname, 'python'),
    };
    this.decompiledPath = "decompiled"
    this.rootCompiled = false
  }

  decompile(dir,callback) {
    this.rootCompiled = dir
    PythonShell.run('decompiler.py', { args: [ '-s', dir, '-d' , path.join(this.rootCompiled, this.decompiledPath) ] }, (err, results) => {
      if (err) throw err;
      callback(err, results)
    });
  }

  compile(file, callback) {
    if (this.rootCompiled) {
      // ..\Pythontest\python.exe -O -m py_compile ~\AppData\Local\Temp\mcc_orangeboxremover\decompiled\mc_injections.py
      PythonShell.run('compile.py', { args: [ path.join(this.rootCompiled, this.decompiledPath, file) ] }, (err, results) => {
        if (err) { throw err }

        // If the compiled file does not exsist assume a compilation error.
        const FileName = file.split('.')[0]
        if (!fs.existsSync(path.join(this.rootCompiled, this.decompiledPath, '__pycache__', `${FileName}.cpython-37.pyc`))) {
          callback(new Error(`Failed to compile:
${path.join(this.rootCompiled, file)}
${results}`))
          return;
        }
        callback(null, results)
      });
    } else {
      throw new Error('decompile command has not been run previous')
    }
  }

  clearCompiled(callback) {
    if (this.rootCompiled) {
      rimraf(path.join(this.rootCompiled, this.decompiledPath), callback);
    } else {
      throw new Error('decompile command has not been run previous')
    }
  }

  validPythonPath() {
    const version = PythonShell.getVersionSync(PythonShell.defaultOptions.pythonPath)
    console.log(version)
    const match = version.match(/[3.7.0]/g)
    if (match === false) {
      return false
    }
    return match[0] == '3' && match[2] == '7' && match[4] == '0'
  }

  replaceLines(source, find, replace, callback){
    if (!fs.existsSync(source)) {
      callback(new Error(`Missing:source
${source},
This file is required, did you select the correct MC_Cmd_Center file?`))
      return;
    }

    fs.readFile(source, 'utf8', (err,data) => {
      if (err) { throw err }
      var result = data.replace(find, replace);
      fs.writeFile(source, result, 'utf8', (err) => {
        if (err) { throw err }
        callback()
      });
    });
  }
}
