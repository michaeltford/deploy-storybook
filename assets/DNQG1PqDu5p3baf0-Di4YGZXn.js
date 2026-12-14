const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GHUpHFIPqFQq6Uex-txGVrhVo.js","./rolldown-runtime-DkW27tQK.js","./B7ZDuVueFTURAsPB-C4O1u7eb.js","./preload-helper-wdlQj8DP.js","./v0vJrsgaLpxI48Co-CnRhRb3O.js","./DkKOGLVVB2wiE_F0-DCIMF8d0.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./preload-helper-wdlQj8DP.js";import{n as r,t as i}from"./DkKOGLVVB2wiE_F0-DCIMF8d0.js";async function a(){if(typeof Worker<`u`&&!l()){let{createPythonWorkerRuntime:e}=await n(async()=>{let{createPythonWorkerRuntime:e}=await import(`./GHUpHFIPqFQq6Uex-txGVrhVo.js`);return{createPythonWorkerRuntime:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);return e()}if(l()){let e;try{e=await u(`pyodide`)}catch{throw Error(`Python is not available here: the 'pyodide' package that @sheetxl/scripting depends on could not be loaded.`)}let{fileURLToPath:t}=await u(`node:url`),n=Object.values(i)[0],r=n?t(new URL(`./`,n.url)):void 0;return c(await e.loadPyodide(r?{packageBaseUrl:r}:void 0))}throw Error(`Python is not available here: this page cannot start a worker.`)}var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=String.raw`
import datetime as _sxl_dt, decimal as _sxl_decimal, math as _sxl_math, random as _sxl_random, re as _sxl_re, sys as _sxl_sys, types as _sxl_types

_sxl_state = {'request': None, 'call': None, 'formats': None, 'random': None}

class _SxlFormulaError(Exception):
    """An error a cell shows: raise FormulaError('#NUM!') and the cell answers #NUM!."""
    def __init__(self, label, message=None):
        super().__init__(message or label)
        self.label = label

_SXL_ERROR_LABELS = ('#NULL!', '#DIV/0!', '#VALUE!', '#REF!', '#NAME?', '#NUM!', '#N/A')
_SXL_1904 = 1462
_SXL_MAX_SERIAL = 2958465
_SXL_JDN_0 = 2415019

def _sxl_not_implemented(member, detail=''):
    raise NotImplementedError('FormulaContext.' + member + ' is not implemented for Python yet' + (' ' + detail if detail else '') + '.')

def _sxl_outside(member):
    return RuntimeError('FormulaContext.' + member + '() is only valid while a cell is calling the function.')

def _sxl_req(member):
    r = _sxl_state['request']
    if r is None:
        raise _sxl_outside(member)
    return r

def _sxl_facts(member):
    c = _sxl_state['call']
    if c is None:
        raise _sxl_outside(member)
    return c

def _sxl_is_number(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)

def _sxl_1904(member):
    return bool(_sxl_req(member)['date1904'])

def _sxl_jdn(y, m, d):
    a = (14 - m) // 12
    yy = y + 4800 - a
    mm = m + 12 * a - 3
    return d + (153 * mm + 2) // 5 + 365 * yy + yy // 4 - yy // 100 + yy // 400 - 32045

def _sxl_serial_civil(y, m, d):
    first = _sxl_jdn(y, m, 1) - _SXL_JDN_0
    if first <= 60:
        first -= 1
    return first + d - 1

def _sxl_serial_fields(y, mo, d, h=0, mi=0, s=0, ms=0):
    seconds = h * 3600 + mi * 60 + s + ms / 1000
    carry = _sxl_math.floor(seconds / 86400)
    return _sxl_serial_civil(y, mo, d) + carry + (seconds - carry * 86400) / 86400

def _sxl_ymd(n):
    if n >= 0:
        if n == 0:
            return (1900, 1, 0)
        if n == 60:
            return (1900, 2, 29)
        if n < 60:
            return (1900, 1 if n < 32 else 2, ((n - 1) % 31) + 1)
    l = n + 68569 + 2415019
    k = (4 * l) // 146097
    l = l - (146097 * k + 3) // 4
    i = (4000 * (l + 1)) // 1461001
    l = l - (1461 * i) // 4 + 31
    j = (80 * l) // 2447
    day = l - (2447 * j) // 80
    l = j // 11
    return (int(100 * (k - 49) + i + l), int(j + 2 - 12 * l), int(day))

def _sxl_fields(serial):
    date = int(serial)
    t = 86400 * (serial - date)
    time = _sxl_math.floor(t)
    if t - time > 0.9999:
        time += 1
        if time == 86400:
            time = 0
    x = 86400 + time if time < 0 else time
    y, m, d = _sxl_ymd(_sxl_math.floor(serial))
    return (y, m, d, _sxl_math.floor(x / 60 / 60) % 60, _sxl_math.floor(x / 60) % 60, _sxl_math.floor(x) % 60)

def _sxl_millis(serial):
    t = 86400 * (serial - _sxl_math.floor(serial))
    u = t - _sxl_math.floor(t)
    if u > 0.9999 or u < 1e-6:
        u = 0
    return _sxl_math.floor(u * 1000 + 0.5)

def _sxl_round(value, digits):
    q = _sxl_decimal.Context(prec=digits, rounding=_sxl_decimal.ROUND_HALF_UP).plus(_sxl_decimal.Decimal(value))
    sign, figures, exponent = q.as_tuple()
    text = ''.join(str(f) for f in figures)
    trimmed = text.rstrip('0') or '0'
    return trimmed, len(text) - 1 + exponent

def _sxl_number_text(value, decimal, budget):
    if value == 0:
        return '0'
    if not _sxl_math.isfinite(value):
        return str(value)
    negative = value < 0
    digits, exp = _sxl_round(abs(value), 15)
    text = None
    if exp >= 0:
        whole = exp + 1
        if len(digits) > whole:
            text = digits[:whole] + decimal + digits[whole:]
        elif whole <= budget:
            text = digits.ljust(whole, '0')
    else:
        zeros = -exp - 1
        if 2 + zeros + len(digits) <= budget:
            text = '0' + decimal + '0' * zeros + digits
    if text is None:
        if budget == 20 and abs(exp) >= 100:
            digits, exp = _sxl_round(abs(value), 14)
        mantissa = digits[0] + decimal + digits[1:] if len(digits) > 1 else digits
        text = mantissa + ('E-' if exp < 0 else 'E+') + ('0' + str(abs(exp)) if abs(exp) < 10 else str(abs(exp)))
    return '-' + text if negative else text

def _sxl_round15(v):
    return float(_sxl_decimal.Context(prec=15, rounding=_sxl_decimal.ROUND_HALF_UP).plus(_sxl_decimal.Decimal(v)))

def _sxl_compare_numbers(a, b):
    if a == b:
        return 0
    if not _sxl_math.isfinite(a) or not _sxl_math.isfinite(b):
        return -1 if a < b else (1 if a > b else 0)
    diff = a - b
    if abs(diff) > max(abs(a), abs(b)) * 1e-14:
        return -1 if diff < 0 else 1
    ra = _sxl_round15(a)
    rb = _sxl_round15(b)
    return 0 if ra == rb else (-1 if ra < rb else 1)

def _sxl_column(index):
    name = ''
    index += 1
    while index > 0:
        index, rest = divmod(index - 1, 26)
        name = chr(65 + rest) + name
    return name

def _sxl_cell_text(row, column, fixed_row, fixed_column):
    return ('$' if fixed_column else '') + _sxl_column(column) + ('$' if fixed_row else '') + str(row + 1)

class _SxlRuntime:
    """The environment the formula is running in, as IRuntime describes it."""
    def __init__(self, request):
        self._r = request
    def isDate1904(self):
        return bool(self._r['date1904'])
    def getLocale(self):
        return self._r['locale']
    def getLocaleProfile(self):
        return self._r['profile']
    def isR1C1(self):
        return bool(self._r['runtime'].get('r1c1'))
    def getCompatibilityVersion(self):
        return self._r['runtime'].get('compatibilityVersion')
    def getVersion(self):
        return self._r['runtime'].get('version')
    def getOS(self):
        return self._r['runtime'].get('os')
    def getLocation(self):
        return self._r['runtime'].get('location')
    def getUser(self):
        return self._r['runtime'].get('user')
    def getDescription(self):
        return self._r['runtime'].get('description')
    def getNow(self):
        return self._r['runtime'].get('clock')
    def getRandom(self):
        return FormulaContext.getRandom()

class _SxlFormulaContext:
    """What a worksheet function may know beyond its arguments: the formula context of the cell
    calling it, with the members and names of the TypeScript FormulaContext."""

    def getRow(self):
        return _sxl_facts('getRow')['row']

    def getColumn(self):
        return _sxl_facts('getColumn')['column']

    def getSheetCount(self):
        return _sxl_facts('getSheetCount')['sheetCount']

    def getSheetIndex(self, sheet=None):
        if sheet is not None:
            _sxl_not_implemented('getSheetIndex', 'for a sheet named by text')
        return _sxl_facts('getSheetIndex')['sheetIndex']

    def isImplicitIntersect(self):
        return bool(_sxl_facts('isImplicitIntersect')['implicit'])

    def getAddress(self, coords=None, r1c1=False):
        if coords is None:
            facts = _sxl_facts('getAddress')
            return facts['addressR1C1'] if r1c1 else facts['address']
        if r1c1 or coords.get('scope'):
            _sxl_not_implemented('getAddress', 'for R1C1 or a sheet')
        if 'rowIndex' in coords:
            return _sxl_cell_text(coords['rowIndex'], coords['colIndex'], coords.get('$rowIndex'), coords.get('$colIndex'))
        entire = _sxl_req('getAddress')['entire']
        if (coords['rowStart'] == 0 and coords['rowEnd'] >= entire['rowEnd']) or (coords['colStart'] == 0 and coords['colEnd'] >= entire['colEnd']):
            _sxl_not_implemented('getAddress', 'for whole rows or columns')
        start = _sxl_cell_text(coords['rowStart'], coords['colStart'], coords.get('$rowStart'), coords.get('$colStart'))
        end = _sxl_cell_text(coords['rowEnd'], coords['colEnd'], coords.get('$rowEnd'), coords.get('$colEnd'))
        return start if start == end else start + ':' + end

    def getEntireCoords(self):
        return dict(_sxl_req('getEntireCoords')['entire'])

    def getNow(self):
        return _sxl_req('getNow')['now']

    def getRandom(self):
        facts = _sxl_facts('getRandom')
        if _sxl_state['random'] is None:
            seed = _sxl_req('getRandom')['seed']
            _sxl_state['random'] = _sxl_random.Random(str(seed) + ':' + str(facts['sheetIndex']) + ':' + str(facts['row']) + ':' + str(facts['column']))
        return _sxl_state['random'].random()

    def getRuntime(self):
        return _SxlRuntime(_sxl_req('getRuntime'))

    def formatResults(self, numFmt, coords=None):
        if _sxl_state['formats'] is None:
            raise _sxl_outside('formatResults')
        if not isinstance(numFmt, str):
            raise TypeError('formatResults takes a number format as text')
        part = None
        if coords is not None:
            part = {}
            for key in ('rowStart', 'rowEnd', 'colStart', 'colEnd'):
                if coords.get(key) is not None:
                    part[key] = int(coords[key])
        _sxl_state['formats'].append([numFmt, part])

    def isValidDate(self, value, jsDateOnly=False):
        if isinstance(value, (_sxl_dt.date, _sxl_dt.datetime)):
            return True
        if jsDateOnly:
            return False
        return _sxl_is_number(value) and 0 <= value <= _SXL_MAX_SERIAL

    def toSerialDate(self, date, dateOnly=False):
        if isinstance(date, _sxl_dt.datetime):
            serial = _sxl_serial_fields(date.year, date.month, date.day, date.hour, date.minute, date.second, date.microsecond / 1000)
        elif isinstance(date, _sxl_dt.date):
            serial = _sxl_serial_fields(date.year, date.month, date.day)
        else:
            raise TypeError('toSerialDate takes a date or a datetime')
        if _sxl_1904('toSerialDate'):
            serial -= _SXL_1904
        return _sxl_math.floor(serial) if dateOnly else serial

    def fromSerialDate(self, serialDate, dateOnly=False):
        system = _sxl_1904('fromSerialDate')
        if not _sxl_is_number(serialDate) or _sxl_math.isnan(serialDate) or serialDate < 0:
            return None
        serial = _sxl_math.floor(serialDate) if dateOnly else serialDate
        serial = serial + _SXL_1904 if system else serial
        if serial > _SXL_MAX_SERIAL:
            return None
        y, m, d, hh, mm, ss = _sxl_fields(serial)
        return _sxl_dt.datetime(y, m, 1) + _sxl_dt.timedelta(days=d - 1, hours=hh, minutes=mm, seconds=ss, milliseconds=_sxl_millis(serial))

    def getDateParts(self, serialDate, reuseParts=None):
        system = _sxl_1904('getDateParts')
        if not _sxl_is_number(serialDate) or _sxl_math.isnan(serialDate) or serialDate < 0:
            raise _SxlFormulaError('#NUM!')
        serial = serialDate + _SXL_1904 if system else serialDate
        shifted = serial + 0.5 / 86400
        whole = _sxl_math.floor(shifted)
        if whole > _SXL_MAX_SERIAL:
            raise _SxlFormulaError('#NUM!')
        y, m, d = _sxl_ymd(whole)
        second_of_day = _sxl_math.floor((shifted - whole) * 86400)
        sun0 = (6 + whole) % 7
        return _sxl_types.SimpleNamespace(year=y, month=m, day=d, hour=int(second_of_day / 3600),
            minute=int(second_of_day / 60) % 60, second=second_of_day % 60, millis=_sxl_millis(serial),
            dow=7 if sun0 == 0 else sun0)

    def getSerialDate(self, year, month, day, hour=0, minute=0, second=0, millis=0):
        serial = _sxl_serial_fields(year, month, day, hour, minute, second, millis)
        return serial - _SXL_1904 if _sxl_1904('getSerialDate') else serial

    def toText(self, value, literal=False):
        if isinstance(value, str):
            return value
        if value is None:
            return ''
        if isinstance(value, bool):
            words = _sxl_req('toText')['words']
            return words[0] if value else words[1]
        if isinstance(value, (_sxl_dt.date, _sxl_dt.datetime)):
            value = self.toSerialDate(value)
        if _sxl_is_number(value):
            decimal = _sxl_req('toText')['profile']['decimal']
            return _sxl_number_text(float(value), decimal, 21 if literal else 20)
        raise TypeError('toText takes a value a cell can hold, not a ' + type(value).__name__)

    def parseAsLiteral(self, text):
        words = _sxl_req('parseAsLiteral')['words']
        upper = text.upper()
        if upper == 'TRUE' or upper == words[0].upper():
            return True
        if upper == 'FALSE' or upper == words[1].upper():
            return False
        return upper if upper in _SXL_ERROR_LABELS else None

    def _plain_number(self, text, member):
        profile = _sxl_req(member)['profile']
        decimal = _sxl_re.escape(profile['decimal'])
        group = _sxl_re.escape(profile['group'])
        match = _sxl_re.fullmatch(r' *([+-]?)(\d{1,3}(?:' + group + r'\d{3})+|\d*)(?:' + decimal + r'(\d*))?(?:[eE]([+-]?\d+))? *(%?) *', text)
        if not match or not (match.group(2) or match.group(3)):
            return None
        sign, whole, fraction, exponent, percent = match.groups()
        number = float((sign or '') + (whole or '0').replace(profile['group'], '') + '.' + (fraction or '0') + ('e' + exponent if exponent else ''))
        return number / 100 if percent else number

    def parseAsNumber(self, textOrNumber, options=None):
        if textOrNumber is None:
            return None
        if _sxl_is_number(textOrNumber):
            return textOrNumber
        if isinstance(textOrNumber, str):
            if textOrNumber in _SXL_ERROR_LABELS:
                raise _SxlFormulaError(textOrNumber)
            number = self._plain_number(textOrNumber, 'parseAsNumber')
            if number is None:
                _sxl_not_implemented('parseAsNumber', 'for text that is not a plain number')
            return number
        raise _SxlFormulaError('#VALUE!')

    def parseAsSerialDate(self, textOrNumber, requireDate=False):
        if _sxl_is_number(textOrNumber):
            return textOrNumber
        if isinstance(textOrNumber, (_sxl_dt.date, _sxl_dt.datetime)):
            return self.toSerialDate(textOrNumber)
        if isinstance(textOrNumber, str) and textOrNumber in _SXL_ERROR_LABELS:
            raise _SxlFormulaError(textOrNumber)
        _sxl_not_implemented('parseAsSerialDate', 'for text')

    def parseAsDate(self, serialOrString, requireDate=False):
        if isinstance(serialOrString, (_sxl_dt.date, _sxl_dt.datetime)):
            return serialOrString
        if _sxl_is_number(serialOrString):
            return self.fromSerialDate(serialOrString)
        if isinstance(serialOrString, str) and serialOrString in _SXL_ERROR_LABELS:
            raise _SxlFormulaError(serialOrString)
        _sxl_not_implemented('parseAsDate', 'for text')

    def compare(self, a, b, options=None):
        if isinstance(a, (_sxl_dt.date, _sxl_dt.datetime)):
            a = self.toSerialDate(a)
        if isinstance(b, (_sxl_dt.date, _sxl_dt.datetime)):
            b = self.toSerialDate(b)
        if a is None:
            if b is None:
                return 0
            a = '' if isinstance(b, str) else (False if isinstance(b, bool) else 0)
        elif b is None:
            b = '' if isinstance(a, str) else (False if isinstance(a, bool) else 0)
        def rank(v):
            if isinstance(v, bool):
                return 2
            if _sxl_is_number(v):
                return 0
            if isinstance(v, str):
                return 1
            raise TypeError('compare takes values a cell can hold, not a ' + type(v).__name__)
        ra = rank(a)
        rb = rank(b)
        if ra != rb:
            return -1 if ra < rb else 1
        if ra == 0:
            return _sxl_compare_numbers(a, b)
        if ra == 2:
            return 0 if a == b else (1 if a else -1)
        if a == b:
            return 0
        _sxl_not_implemented('compare', 'for two different texts')

for _sxl_name in ('getValueAt', 'getFormulaAt', 'getSpillAt', 'getReference', 'getResizedReference', 'createRange',
                  'flattenAreas', 'filterHidden', 'filterTotals', 'getFunction', 'createCriteria', 'dbQuery', 'createPivot',
                  'getPivotAt', 'getArgs', 'createRichData', 'defer', 'getNumberFormat'):
    setattr(_SxlFormulaContext, _sxl_name, (lambda member: lambda self, *args, **kwargs: _sxl_not_implemented(member))(_sxl_name))

FormulaContext = _SxlFormulaContext()
_sxl_module = _sxl_types.ModuleType('sheetxl', 'The formula context of the cell calling a worksheet function.')
_sxl_module.FormulaContext = FormulaContext
_sxl_module.FormulaError = _SxlFormulaError
_sxl_sys.modules['sheetxl'] = _sxl_module
`+`
import ast, datetime, importlib.util, inspect, json, math, sys, types, typing
_sxl_files = {}
_sxl_convs = {}
def _sxl_int(v):
    return int(v) if isinstance(v, float) and math.isfinite(v) else v
def _sxl_datetime(v):
    return v
def _sxl_date(v):
    return v.date() if isinstance(v, datetime.datetime) else v
def _sxl_rows(v):
    return v if isinstance(v, list) and all(isinstance(r, list) for r in v) else [[v]]
def _sxl_frame(v):
    rows = _sxl_rows(v)
    return sys.modules['pandas'].DataFrame(rows[1:], columns=rows[0])
def _sxl_array(dtype):
    def conv(v):
        np = sys.modules['numpy']
        return np.array(_sxl_rows(v), dtype=dtype) if dtype is not None else np.array(_sxl_rows(v))
    return conv
def _sxl_kind(t):
    return (getattr(t, '__module__', None) or '').split('.')[0], getattr(t, '__name__', None)
def _sxl_array_dtype(h):
    try:
        dtype = typing.get_args(typing.get_args(h)[1])[0]
        return dtype if isinstance(dtype, type) else None
    except Exception:
        return None
def _sxl_conv(h):
    o = typing.get_origin(h)
    kind = _sxl_kind(o or h)
    if kind == ('pandas', 'DataFrame'):
        return _sxl_frame
    if kind == ('numpy', 'ndarray'):
        return _sxl_array(_sxl_array_dtype(h) if o is not None else None)
    if o is typing.Union or o is types.UnionType:
        rest = [x for x in typing.get_args(h) if x is not type(None)]
        return _sxl_conv(rest[0]) if len(rest) == 1 else None
    if o is list:
        args = typing.get_args(h)
        inner = _sxl_conv(args[0]) if args else None
        if inner is None:
            return None
        return lambda v: [inner(x) for x in v] if isinstance(v, list) else inner(v)
    if h is int:
        return _sxl_int
    if h is datetime.datetime:
        return _sxl_datetime
    if h is datetime.date:
        return _sxl_date
    return None
def _sxl_converters(fn):
    try:
        hints = typing.get_type_hints(fn)
    except Exception:
        hints = {}
    fixed = []
    rest = None
    for p in inspect.signature(fn).parameters.values():
        c = _sxl_conv(hints[p.name]) if p.name in hints else None
        if p.kind == inspect.Parameter.VAR_POSITIONAL:
            rest = c
        elif p.kind in (inspect.Parameter.POSITIONAL_ONLY, inspect.Parameter.POSITIONAL_OR_KEYWORD):
            fixed.append(c)
    return (fixed, rest)
def _sxl_define(path, source, filename=None):
    ns = {'__name__': '__sxl__'}
    exec(compile(source, filename or path, 'exec'), ns)
    out = []
    convs = {}
    for k, v in ns.items():
        if k.startswith('_') or not inspect.isfunction(v) or v.__module__ != '__sxl__':
            continue
        params = [{'name': p.name, 'optional': p.default is not inspect.Parameter.empty}
                  for p in inspect.signature(v).parameters.values()]
        out.append({'name': k, 'params': params, 'doc': inspect.getdoc(v) or ''})
        convs[k] = _sxl_converters(v)
    _sxl_files[path] = ns
    _sxl_convs[path] = convs
    return json.dumps(out)
def _sxl_literal(node):
    if isinstance(node, ast.Constant) and (node.value is None or isinstance(node.value, (int, float, str))):
        if isinstance(node.value, float) and not math.isfinite(node.value):
            return None
        return (node.value,)
    if (isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub) and isinstance(node.operand, ast.Constant)
            and isinstance(node.operand.value, (int, float)) and not isinstance(node.operand.value, bool)
            and math.isfinite(node.operand.value)):
        return (-node.operand.value,)
    return None
def _sxl_span(lines, node):
    def col(line, offset):
        text = lines[line - 1] if 0 < line <= len(lines) else ''
        return len(text.encode('utf-8')[:offset].decode('utf-8', 'ignore')) + 1
    end_line = getattr(node, 'end_lineno', None) or node.lineno
    end_offset = getattr(node, 'end_col_offset', None)
    if end_offset is None:
        end_offset = node.col_offset
    return [node.lineno, col(node.lineno, node.col_offset), end_line, col(end_line, end_offset)]
def _sxl_dotted(node):
    if isinstance(node, ast.Name):
        return node.id
    if isinstance(node, ast.Attribute):
        base = _sxl_dotted(node.value)
        return base + '.' + node.attr if base else None
    return None
def _sxl_hint(node, member=False):
    text = ast.unparse(node)
    if not member and isinstance(node, ast.Constant) and isinstance(node.value, str) and node.value.strip():
        try:
            inner = _sxl_hint(ast.parse(node.value.strip(), mode='eval').body)
            inner['t'] = node.value
            return inner
        except SyntaxError:
            return {'k': 'other', 't': text}
    literal = _sxl_literal(node)
    if literal is not None or (isinstance(node, ast.Constant) and isinstance(node.value, bool)):
        return {'k': 'const', 'v': node.value if literal is None else literal[0], 't': text}
    name = _sxl_dotted(node)
    if name is not None:
        return {'k': 'name', 'n': name, 't': text}
    if isinstance(node, ast.Subscript):
        base = _sxl_dotted(node.value) or ast.unparse(node.value)
        items = node.slice.elts if isinstance(node.slice, ast.Tuple) else [node.slice]
        member = base.split('.')[-1] == 'Literal'
        return {'k': 'sub', 'n': base, 'a': [_sxl_hint(x, member) for x in items], 't': text}
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.BitOr):
        parts = []
        for side in (node.left, node.right):
            h = _sxl_hint(side)
            parts.extend(h['a'] if h['k'] == 'union' else [h])
        return {'k': 'union', 'a': parts, 't': text}
    return {'k': 'other', 't': text}
def _sxl_param(lines, p):
    out = {'name': p.arg, 'span': _sxl_span(lines, p), 'hint': None, 'hintSpan': None}
    if p.annotation is not None:
        out['hint'] = _sxl_hint(p.annotation)
        out['hintSpan'] = _sxl_span(lines, p.annotation)
    return out
def _sxl_check(source, filename):
    try:
        tree = ast.parse(source, filename)
    except SyntaxError as ex:
        return json.dumps({'error': {'type': type(ex).__name__, 'message': ex.msg or str(ex),
            'line': ex.lineno, 'col': ex.offset,
            'endLine': getattr(ex, 'end_lineno', None), 'endCol': getattr(ex, 'end_offset', None)}})
    lines = source.splitlines()
    imports = []
    aliases = {}
    def found(name):
        try:
            return name in sys.modules or importlib.util.find_spec(name) is not None
        except Exception:
            return False
    def visit(node, guarded):
        for child in ast.iter_child_nodes(node):
            if isinstance(child, ast.Import):
                for a in child.names:
                    top = a.name.split('.')[0]
                    if node is tree:
                        aliases[a.asname or top] = a.name if a.asname else top
                    if not guarded:
                        imports.append({'name': top, 'span': _sxl_span(lines, child), 'found': found(top)})
            elif isinstance(child, ast.ImportFrom) and child.level == 0 and child.module:
                top = child.module.split('.')[0]
                if node is tree:
                    for a in child.names:
                        if a.name != '*':
                            aliases[a.asname or a.name] = child.module + '.' + a.name
                if not guarded:
                    imports.append({'name': top, 'span': _sxl_span(lines, child), 'found': found(top)})
            visit(child, guarded or isinstance(child, (ast.Try, getattr(ast, 'TryStar', ast.Try))))
    visit(tree, False)
    out = []
    for node in tree.body:
        if not isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) or node.name.startswith('_'):
            continue
        a = node.args
        positional = list(a.posonlyargs) + list(a.args)
        first_default = len(positional) - len(a.defaults)
        params = []
        for i, p in enumerate(positional):
            param = _sxl_param(lines, p)
            if i >= first_default:
                param['optional'] = True
                literal = _sxl_literal(a.defaults[i - first_default])
                if literal is not None:
                    param['default'] = literal[0]
            params.append(param)
        out.append({'name': node.name, 'line': node.lineno, 'params': params,
            'doc': ast.get_docstring(node) or '', 'isAsync': isinstance(node, ast.AsyncFunctionDef),
            'varargs': _sxl_param(lines, a.vararg) if a.vararg else None,
            'requiredKeywords': [k.arg for k, d in zip(a.kwonlyargs, a.kw_defaults) if d is None],
            'returns': _sxl_hint(node.returns) if node.returns is not None else None,
            'returnsSpan': _sxl_span(lines, node.returns) if node.returns is not None else None})
    return json.dumps({'functions': out, 'imports': imports, 'aliases': aliases})
def _sxl_decode(o):
    if len(o) == 1 and '$date' in o:
        return datetime.datetime.fromisoformat(o['$date'])
    return o
def _sxl_encode(v):
    if isinstance(v, (datetime.date, datetime.datetime)):
        return {'$date': v.isoformat()}
    if _sxl_kind(type(v))[0] == 'numpy' and hasattr(v, 'item'):
        return v.item()
    raise TypeError('a ' + type(v).__name__ + ' cannot be shown in a cell')
def _sxl_missing(v):
    return None if isinstance(v, float) and math.isnan(v) else v
def _sxl_label(v):
    return ' '.join(str(x) for x in v) if isinstance(v, tuple) else _sxl_missing(v)
def _sxl_out(r):
    kind = _sxl_kind(type(r))
    if kind == ('pandas', 'DataFrame'):
        body = r.astype(object).where(r.notna(), None).values.tolist()
        return [[_sxl_label(c) for c in r.columns]] + body
    if kind == ('pandas', 'Series'):
        return [[v] for v in r.astype(object).where(r.notna(), None).tolist()]
    if kind == ('numpy', 'ndarray'):
        values = r.tolist()
        if isinstance(values, list):
            return [[_sxl_missing(x) for x in row] if isinstance(row, list) else _sxl_missing(row) for row in values]
        return values
    return r
def _sxl_one(fn, convs, args, facts):
    _sxl_state['call'] = facts
    _sxl_state['formats'] = []
    _sxl_state['random'] = None
    try:
        fixed, rest = convs
        n = len(fixed)
        args = [fixed[i](x) if i < n and fixed[i] else (rest(x) if i >= n and rest else x) for i, x in enumerate(args)]
        r = _sxl_out(fn(*args))
        if isinstance(r, float) and not math.isfinite(r):
            return {'e': '#NUM!', 'm': 'The result is not a finite number.'}
        out = {'v': json.loads(json.dumps(r, allow_nan=False, default=_sxl_encode))}
        if _sxl_state['formats']:
            out['f'] = _sxl_state['formats']
        return out
    except _SxlFormulaError as ex:
        return {'e': ex.label, 'm': str(ex)}
    except Exception as ex:
        return {'e': '#VALUE!', 'm': type(ex).__name__ + ': ' + str(ex)}
    finally:
        _sxl_state['call'] = None
        _sxl_state['formats'] = None
        _sxl_state['random'] = None
def _sxl_call(path, name, args_list_json, context_json=None):
    fn = _sxl_files[path][name]
    convs = _sxl_convs.get(path, {}).get(name, ([], None))
    context = json.loads(context_json) if context_json else None
    facts = context['calls'] if context else None
    _sxl_state['request'] = context['request'] if context else None
    try:
        return json.dumps([_sxl_one(fn, convs, a, facts[i] if facts else None)
            for i, a in enumerate(json.loads(args_list_json, object_hook=_sxl_decode))])
    finally:
        _sxl_state['request'] = None
`,s=e=>{let t=(e instanceof Error?e.message:String(e)).trim().split(`
`),n=t.findIndex(e=>e.includes(`File "functions/`)||/^\s+File "[^<]/.test(e));return(n>=0?t.slice(n):t.slice(-3)).join(`
`).trim()},c=e=>{e.runPython(o);let t=e.globals.get(`_sxl_define`),n=e.globals.get(`_sxl_check`),r=e.globals.get(`_sxl_call`);return{async define(n,r,i){try{return await(async(e,t)=>{if(!e.loadPackagesFromImports)return;let n=[];if(await e.loadPackagesFromImports(t,{messageCallback:()=>{},errorCallback:e=>n.push(e)}),n.length>0)throw Error(n.join(`
`))})(e,r),JSON.parse(t(n,r,i??n))}catch(e){throw Error(s(e))}},check:async(e,t)=>JSON.parse(n(e,t)),call:async(e,t,n,i)=>JSON.parse(r(e,t,JSON.stringify(n),i??null)),dispose(){}}},l=()=>typeof globalThis.process?.versions?.node==`string`,u=e=>n(()=>import(e),[],import.meta.url)})))()}export{o as i,a as n,d as r,s as t};