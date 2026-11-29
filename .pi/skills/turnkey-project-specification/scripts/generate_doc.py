#!/usr/bin/env python3
import sys
import os
import subprocess
import re

def markdown_to_html(md_text):
    """
    Простой конвертер Markdown в стилизованный HTML.
    Поддерживает заголовки #, ##, ###, ####, списки -, таблицы, выделения **bold**, *italic*, ссылки и картинки.
    """
    lines = md_text.split('\n')
    html_lines = []
    in_list = False
    
    for line in lines:
        line_str = line.strip()
        
        # Заголовки
        if line_str.startswith('# '):
            if in_list: html_lines.append('ul>'); in_list = False
            html_lines.append(f'<h1>{line_str[2:].strip()}</h1>')
            continue
        elif line_str.startswith('## '):
            if in_list: html_lines.append('</ul>'); in_list = False
            html_lines.append(f'<h2>{line_str[3:].strip()}</h2>')
            continue
        elif line_str.startswith('### '):
            if in_list: html_lines.append('</ul>'); in_list = False
            html_lines.append(f'<h3>{line_str[4:].strip()}</h3>')
            continue
        elif line_str.startswith('#### '):
            if in_list: html_lines.append('</ul>'); in_list = False
            html_lines.append(f'<h4>{line_str[5:].strip()}</h4>')
            continue
        elif line_str.startswith('##### '):
            if in_list: html_lines.append('</ul>'); in_list = False
            html_lines.append(f'<h5>{line_str[6:].strip()}</h5>')
            continue

        # Списки
        if line_str.startswith('- ') or line_str.startswith('* '):
            if not in_list:
                html_lines.append('<ul>')
                in_list = True
            item_text = line_str[2:].strip()
            # Форматирование внутри элемента
            item_text = format_inline(item_text)
            html_lines.append(f'<li>{item_text}</li>')
            continue
        else:
            if in_list and not line_str.startswith('- ') and not line_str.startswith('* '):
                html_lines.append('</ul>')
                in_list = False

        if not line_str:
            continue
            
        # Обычный абзац
        p_text = format_inline(line_str)
        html_lines.append(f'<p>{p_text}</p>')
        
    if in_list:
        html_lines.append('</ul>')

    body_content = '\n'.join(html_lines)
    
    full_html = f"""<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<style>
    body {{
        font-family: 'Liberation Sans', 'DejaVu Sans', Arial, sans-serif;
        line-height: 1.6;
        color: #1a1a1a;
        margin: 40px;
    }}
    h1 {{
        color: #1a365d;
        border-bottom: 2px solid #2b6cb0;
        padding-bottom: 8px;
        font-size: 24pt;
        margin-top: 24pt;
    }}
    h2 {{
        color: #2b6cb0;
        border-bottom: 1px solid #e2e8f0;
        padding-bottom: 4px;
        font-size: 18pt;
        margin-top: 18pt;
    }}
    h3 {{
        color: #2d3748;
        font-size: 14pt;
        margin-top: 14pt;
    }}
    h4 {{
        color: #4a5568;
        font-size: 12pt;
        margin-top: 12pt;
    }}
    p {{
        margin-bottom: 10pt;
        text-align: justify;
    }}
    ul {{
        margin-bottom: 10pt;
        padding-left: 20pt;
    }}
    li {{
        margin-bottom: 4pt;
    }}
    strong {{
        color: #1a202c;
    }}
    img {{
        max-width: 100%;
        height: auto;
        display: block;
        margin: 15px 0;
        border: 1px solid #cbd5e0;
        border-radius: 4px;
    }}
    blockquote {{
        background: #f7fafc;
        border-left: 4px solid #3182ce;
        margin: 10px 0;
        padding: 10px 15px;
        color: #4a5568;
    }}
</style>
</head>
<body>
{body_content}
</body>
</html>"""
    return full_html

def format_inline(text):
    # **bold**
    text = re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', text)
    # *italic*
    text = re.sub(r'\*(.*?)\*', r'<em>\1</em>', text)
    # `code`
    text = re.sub(r'`(.*?)`', r'<code>\1</code>', text)
    # ![alt](url)
    text = re.sub(r'!\[(.*?)\]\((.*?)\)', r'<img src="\2" alt="\1">', text)
    # [text](url)
    text = re.sub(r'\[(.*?)\]\((.*?)\)', r'<a href="\2">\1</a>', text)
    return text

def convert_document(input_md_path, output_path, target_format):
    if not os.path.exists(input_md_path):
        print(f"Error: Input file {input_md_path} does not exist.")
        sys.exit(1)
        
    with open(input_md_path, 'r', encoding='utf-8') as f:
        md_content = f.read()
        
    html_content = markdown_to_html(md_content)
    
    tmp_html = input_md_path + ".tmp.html"
    with open(tmp_html, 'w', encoding='utf-8') as f:
        f.write(html_content)
        
    out_dir = os.path.dirname(output_path) or '.'
    out_filename = os.path.basename(output_path)
    base_name = os.path.splitext(out_filename)[0]
    
    target_format = target_format.lower().strip('.')
    
    if target_format == 'md':
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(md_content)
        print(f"Successfully generated MD document: {output_path}")
        if os.path.exists(tmp_html): os.remove(tmp_html)
        return

    if target_format == 'html':
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(html_content)
        print(f"Successfully generated HTML document: {output_path}")
        if os.path.exists(tmp_html): os.remove(tmp_html)
        return

    if target_format not in ['docx', 'odt', 'pdf']:
        print(f"Unsupported format: {target_format}. Fallback to docx.")
        target_format = 'docx'
        
    # LibreOffice conversion via HTML -> ODT -> target format
    tmp_odt = os.path.join(out_dir, f"{base_name}_tmp.odt")
    
    # 1. HTML -> ODT
    cmd1 = ["soffice", "--headless", "--convert-to", "odt", tmp_html, "--outdir", out_dir]
    res1 = subprocess.run(cmd1, capture_output=True, text=True)
    
    created_odt_from_html = os.path.join(out_dir, os.path.splitext(os.path.basename(tmp_html))[0] + ".odt")
    
    if target_format == 'odt':
        if os.path.exists(created_odt_from_html):
            os.rename(created_odt_from_html, output_path)
            print(f"Successfully generated ODT document: {output_path}")
        else:
            print(f"Error converting to ODT: {res1.stderr}")
    elif target_format in ['docx', 'pdf']:
        if os.path.exists(created_odt_from_html):
            cmd2 = ["soffice", "--headless", "--convert-to", target_format, created_odt_from_html, "--outdir", out_dir]
            res2 = subprocess.run(cmd2, capture_output=True, text=True)
            created_target = os.path.join(out_dir, os.path.splitext(os.path.basename(created_odt_from_html))[0] + f".{target_format}")
            if os.path.exists(created_target):
                os.rename(created_target, output_path)
                print(f"Successfully generated {target_format.upper()} document: {output_path}")
            else:
                print(f"Error converting to {target_format}: {res2.stderr}")
            if os.path.exists(created_odt_from_html):
                os.remove(created_odt_from_html)
        else:
            print(f"Error in intermediate HTML->ODT step: {res1.stderr}")
            
    if os.path.exists(tmp_html):
        os.remove(tmp_html)

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: generate_doc.py <input_md_path> <output_path> <format: docx|odt|pdf|html|md>")
        sys.exit(1)
        
    input_md = sys.argv[1]
    output_file = sys.argv[2]
    fmt = sys.argv[3]
    convert_document(input_md, output_file, fmt)
