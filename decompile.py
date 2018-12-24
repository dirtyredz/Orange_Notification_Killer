import sys
import os
# import uncompyle6
from uncompyle6.main import decompile_file

original_filename = sys.argv[1].split('.')[0]
original_filepath = original_filename + '.py'
with open(original_filepath, 'w') as f:
    decompile_file(sys.argv[1], f)


# for dirpath, b, filenames in os.walk(os.getcwd()):
#     for filename in filenames:
#         if not filename.endswith('.pyc'):
#             continue

#         filepath = dirpath + '/' + filename
#         original_filename = filename.split('.')[0]
#         original_filepath = dirpath + '/' + original_filename + '.py'
#         with open(original_filepath, 'w') as f:
#             uncompyle6.decompile_file(filepath, f)
