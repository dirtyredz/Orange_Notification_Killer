import { PythonShell } from 'python-shell'

export default class python {
  constructor(pythonDir) {
    this.uncompyle6_installed = false
    this.install_uncompyle6 = this.install_uncompyle6.bind(this)

    PythonShell.defaultOptions = {
      mode: 'text',
      pythonPath: `${pythonDir}/python.exe`,
      scriptPath: `${__dirname}`,
    };
  }
  install_uncompyle6(callback) {
    if (!this.uncompyle6_installed) {
      PythonShell.run('/python-uncompyle6-master/setup.py', { args: [ 'install' ] }, (err, results) => {
        if (err) throw err;
        console.log('Finished!!', results);
        this.uncompyle6_installed = true
        callback()
      });
      return;
    }
    callback()
  }

  decompile(file, callback) {
    this.install_uncompyle6(() => {
      PythonShell.run('decompile.py', { args: [ file ] }, (err, results) => {
        if (err) throw err;
        console.log('finished decompiling mc_file_io.py', results);
        callback()
      });
    })
  }
}
