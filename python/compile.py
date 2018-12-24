import py_compile
import sys
try:
    py_compile.compile(sys.argv[1], None, None, True)
except py_compile.PyCompileError as e:
    print(e)
