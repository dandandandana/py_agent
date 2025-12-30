import zipfile
import os

# 压缩包路径
zip_path = 'D:\SDDSDS'
output_dir = 'D:\SDDSDS'

def extract_zip(zip_path, password=None):
    # 打开压缩包
    with zipfile.ZipFile(zip_path, 'r') as zip_ref:
        # 解压缩文件到指定目录
        zip_ref.extractall(output_dir, pwd=password)

        # 获取解压后的文件名作为密码解压下一层压缩文件
        for file_name in zip_ref.namelist():
            next_zip_path = output_dir + '/' + file_name
            if zipfile.is_zipfile(next_zip_path):
                extract_zip(next_zip_path, password=file_name.encode())

# 创建输出目录
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# 调用函数解压多重压缩文件
extract_zip(zip_path)

# 创建输出目录
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# 调用函数解压多重压缩文件
extract_zip(zip_path)