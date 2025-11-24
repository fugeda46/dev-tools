
from flask import Flask, render_template, request, jsonify, send_file
import qrcode
from io import BytesIO # Changed from 'import io' to 'from io import BytesIO'
import base64

app = Flask(__name__)

# Tool Definitions (Metadata for sidebar and search)
# Tool Definitions
TOOLS = [
    # 格式化 (Formatters)
    {'id': 'json-formatter', 'name': 'JSON 格式化', 'icon': 'json', 'desc': '格式化、验证和压缩 JSON 数据。', 'category': '格式化'},
    {'id': 'code-formatter', 'name': '代码格式化', 'icon': 'code', 'desc': 'HTML/CSS/JS 代码美化。', 'category': '格式化'},
    {'id': 'sql-formatter', 'name': 'SQL 格式化', 'icon': 'database', 'desc': 'SQL 语句格式化和美化。', 'category': '格式化'},
    
    # 编码/加密 (Encoders/Crypto)
    {'id': 'base64', 'name': 'Base64 转换', 'icon': 'code', 'desc': 'Base64 文本和图片编码/解码。', 'category': '编码/加密'},
    {'id': 'url-encoder', 'name': 'URL 编解码', 'icon': 'link', 'desc': 'URL 参数编码和解码。', 'category': '编码/加密'},
    {'id': 'jwt', 'name': 'JWT 解码', 'icon': 'key', 'desc': '解析 JWT Token 内容。', 'category': '编码/加密'},
    {'id': 'html-entity', 'name': 'HTML 实体', 'icon': 'code', 'desc': 'HTML 实体编码/解码。', 'category': '编码/加密'},
    {'id': 'aes', 'name': 'AES 加密', 'icon': 'lock', 'desc': 'AES 文本加密/解密。', 'category': '编码/加密'},
    {'id': 'hash', 'name': '哈希生成', 'icon': 'lock', 'desc': 'MD5, SHA-1, SHA-256 哈希计算。', 'category': '编码/加密'},
    
    # 生成器 (Generators)
    {'id': 'uuid', 'name': 'UUID 生成', 'icon': 'fingerprint', 'desc': '生成 UUID v1/v4。', 'category': '生成器'},
    {'id': 'cron', 'name': 'Cron 表达式', 'icon': 'clock', 'desc': 'Cron 表达式生成和解析。', 'category': '生成器'},
    {'id': 'password', 'name': '密码生成', 'icon': 'key', 'desc': '生成强随机密码。', 'category': '生成器'},
    {'id': 'lorem', 'name': 'Lorem Ipsum', 'icon': 'file-text', 'desc': '生成乱数假文。', 'category': '生成器'},
    {'id': 'qrcode', 'name': '二维码生成', 'icon': 'qr-code', 'desc': '文本/URL 转二维码。', 'category': '生成器'},
    {'id': 'gradient', 'name': 'CSS 渐变', 'icon': 'palette', 'desc': 'CSS 渐变代码生成。', 'category': '生成器'},
    {'id': 'shadow', 'name': 'CSS 阴影', 'icon': 'layers', 'desc': 'CSS 盒子阴影生成。', 'category': '生成器'},
    
    # 转换器 (Converters)
    {'id': 'timestamp', 'name': '时间戳转换', 'icon': 'clock', 'desc': 'Unix 时间戳与日期互转。', 'category': '转换器'},
    {'id': 'color', 'name': '颜色转换', 'icon': 'palette', 'desc': 'HEX/RGB/HSL/CMYK 互转。', 'category': '转换器'},
    {'id': 'case', 'name': '大小写转换', 'icon': 'type', 'desc': '驼峰/下划线/帕斯卡命名转换。', 'category': '转换器'},
    {'id': 'base', 'name': '进制转换', 'icon': 'hash', 'desc': '2/8/10/16 进制互转。', 'category': '转换器'},
    
    # 文本/数据 (Text/Data)
    {'id': 'regex', 'name': '正则测试', 'icon': 'search', 'desc': '正则表达式实时测试。', 'category': '文本/数据'},
    {'id': 'diff', 'name': '文本对比', 'icon': 'git-compare', 'desc': '比较两段文本差异。', 'category': '文本/数据'},
    {'id': 'char-count', 'name': '字符统计', 'icon': 'align-left', 'desc': '统计字数、字符数、行数。', 'category': '文本/数据'},
    {'id': 'markdown', 'name': 'Markdown 预览', 'icon': 'file-text', 'desc': 'Markdown 实时预览。', 'category': '文本/数据'},
    {'id': 'math', 'name': '数学计算', 'icon': 'activity', 'desc': '数学表达式计算器。', 'category': '文本/数据'},
    {'id': 'sort', 'name': '文本排序', 'icon': 'list', 'desc': '文本行排序和去重。', 'category': '文本/数据'},
    {'id': 'dedupe', 'name': '数据去重', 'icon': 'filter', 'desc': '列表/文本去重工具。', 'category': '文本/数据'},
    
    # 网络/其他 (Network/Other)
    {'id': 'ua', 'name': 'UA 解析', 'icon': 'monitor', 'desc': 'User-Agent 字符串解析。', 'category': '网络/其他'},
    {'id': 'ip', 'name': 'IP 查询', 'icon': 'globe', 'desc': '查看本机 IP 信息。', 'category': '网络/其他'},
    {'id': 'http', 'name': 'HTTP 状态码', 'icon': 'server', 'desc': 'HTTP 状态码查询。', 'category': '网络/其他'},
]

CATEGORIES = {
    '格式化': 'Formatters',
    '编码/加密': 'Encoders',
    '生成器': 'Generators',
    '转换器': 'Converters',
    '文本/数据': 'Text',
    '网络/其他': 'Network'
}

@app.context_processor
def inject_tools():
    grouped_tools = {}
    for t in TOOLS:
        cat = t['category']
        if cat not in grouped_tools:
            grouped_tools[cat] = []
        grouped_tools[cat].append(t)
    return dict(tools=TOOLS, grouped_tools=grouped_tools)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/category/<category_name>')
def category(category_name):
    category_tools = [t for t in TOOLS if t['category'] == category_name]
    return render_template('category.html', tools=category_tools, category=category_name)

@app.route('/favorites')
def favorites():
    return render_template('favorites.html')

@app.route('/tool/<tool_id>')
def tool(tool_id):
    # Find tool by id
    tool_info = next((t for t in TOOLS if t['id'] == tool_id), None)
    if not tool_info:
        return "Tool not found", 404
    return render_template(f'tools/{tool_id}.html', tool=tool_info)

# API Endpoints

@app.route('/api/qrcode', methods=['POST'])
def api_qrcode():
    data = request.get_json()
    text = data.get('text', '')
    if not text:
        return jsonify({'error': 'No text provided'}), 400
    
    img = qrcode.make(text)
    buffered = BytesIO()
    img.save(buffered, format="PNG")
    img_str = base64.b64encode(buffered.getvalue()).decode()
    
    return jsonify({'image': f"data:image/png;base64,{img_str}"})

@app.route('/api/ip')
def api_ip():
    # In a real deployment, use request.headers.get('X-Forwarded-For', request.remote_addr)
    ip = request.remote_addr
    return jsonify({'ip': ip})

@app.route('/api/ua')
def api_ua():
    ua_string = request.headers.get('User-Agent')
    # Simple parsing or use a library like user-agents if installed. 
    # For now, just return the string and let frontend parse or display it.
    # Or we can do basic parsing here.
    browser = "Unknown"
    os = "Unknown"
    
    if 'Chrome' in ua_string: browser = 'Chrome'
    elif 'Firefox' in ua_string: browser = 'Firefox'
    elif 'Safari' in ua_string: browser = 'Safari'
    elif 'Edge' in ua_string: browser = 'Edge'
    
    if 'Windows' in ua_string: os = 'Windows'
    elif 'Mac' in ua_string: os = 'macOS'
    elif 'Linux' in ua_string: os = 'Linux'
    elif 'Android' in ua_string: os = 'Android'
    elif 'iPhone' in ua_string or 'iPad' in ua_string: os = 'iOS'
    
    return jsonify({
        'ua': ua_string,
        'browser': browser,
        'os': os
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
