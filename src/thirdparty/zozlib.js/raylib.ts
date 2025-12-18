// Taken from: https://github.com/tsoding/zozlib.js
// Modified primarly for adding "exports" and showcasing some of my TypeScript typing skills.
// Tsoding, if you find this... I'm sorry.

// namespace for C types to give users some guidance
export namespace ct {
    declare const __ctype: unique symbol;
    type CType<S extends string> = { [__ctype]: S };

    declare const __typesize: unique symbol;
    type TypeSize<S extends bigint> = { [__typesize]: S };
    export type Word = 4n | 8n;

    export type typedef<T, B extends string, S extends bigint> 
        = T & CType<B> & TypeSize<S>;

    // Integers
    export type bool        = boolean;// = typedef<boolean,  "bool",               1n>;
    export type char        = typedef<number,   "char",               1n>;
    export type schar       = typedef<number,   "signed char",        1n>;
    export type uchar       = typedef<number,   "unsigned char",      1n>;
    export type short       = typedef<number,   "short",              2n>;
    export type sshort      = typedef<number,   "signed short",       2n>;
    export type ushort      = typedef<number,   "unsigned short",     2n>;
    export type int         = typedef<number,   "int",                4n>;
    export type sint        = typedef<number,   "signed int",         4n>;
    export type uint        = typedef<number,   "unsigned int",       4n>;
    export type long        = typedef<number,   "long",             Word>;
    export type slong       = typedef<number,   "signed long",      Word>;
    export type ulong       = typedef<number,   "unsigned long",    Word>;
    export type longlong    = typedef<number,   "long long",          8n>;
    export type slonglong   = typedef<number,   "signed long long",   8n>;
    export type ulonglong   = typedef<number,   "unsigned long long", 8n>;
    export type __int128    = typedef<number,   "__int128",          16n>;
    export type s__int128   = typedef<number,   "signed __int128",   16n>;
    export type u__int128   = typedef<number,   "unsigned __int128", 16n>;

    // Decimals; these can be just number I guess
    export type float       = number; // = typedef<number,   "float",               4n>;
    export type double      = number; // = typedef<number,   "double",              8n>;
    export type longdouble  = number; // = typedef<number,   "long double",        16n>;

    // Memory & pointer-related stuff
    export type size_t      = typedef<number,   "size_t",            Word>;
    export type ptrdiff_t   = typedef<number,   "ptrdiff_t",         Word>;
    export type intptr_t    = typedef<number,   "intptr_t",          Word>;
    export type uintptr_t   = typedef<number,   "uintptr_t",         Word>;
    declare const __ptrto: unique symbol;
    export type ptr<T>      = size_t & { [__ptrto]: T };
    export type void_ptr    = ptr<typedef<number, "void *", Word>>
    export type string_ptr  = ptr<typedef<number, "const char *", Word>>

    // stdint.h aliases
    export type int8_t      = schar;
    export type uint8_t     = uchar;
    export type int16_t     = sshort;
    export type uint16_t    = ushort;
    export type int32_t     = uint;
    export type uint32_t    = uint;
    export type int64_t     = slonglong;
    export type uint64_t    = ulonglong;
    export type int128_t    = s__int128;
    export type uint128_t   = u__int128;

    // Rust-like aliases
    export type i8      = schar;
    export type u8      = uchar;
    export type i16     = sshort;
    export type u16     = ushort;
    export type i32     = uint;
    export type u32     = uint;
    export type i64     = slonglong;
    export type u64     = ulonglong;
    export type i128    = s__int128;
    export type u128    = u__int128;
    export type f32     = float;
    export type f64     = double;
    export type f128    = longdouble;
}

namespace rl {
    export type Vector2 = ct.typedef<{ x: ct.float, y: ct.float }, "Vector2", 8n>

    export type Color = ct.typedef<{ 
        r: ct.uchar,
        g: ct.uchar,
        b: ct.uchar,
        a: ct.uchar,
    }, "Color", 4n>
    
    export type Rectangle = ct.typedef<{
        x:      float
        y:      float
        width:  float
        height: float
    }, "Rectangle", 16n>

    export type Texture = ct.typedef<{
        id:     int, 
        width:  int, 
        height: int, 
        mipmaps:int,
        format: int,
    }, "Texture", 20n>

    export type Texture2D = Texture;

    export type Image = ct.typedef<{
        data:       ct.void_ptr
        width:      int
        height:     int
        mipmaps:    int    
        format:     int
    }, "Image", 24n>

    type GlyphInfo  = ct.typedef<{
        value:      int,
        offsetX:    int,
        offsetY:    int,
        advanceX:   int,
        image:      Image,
    }, "GlyphInfo", 40n>;

    export type Font = ct.typedef<{
        baseSize:       int,
        glyphCount:     int,
        glyphPadding:   int,
        texture:        Texture2D,
        recs:           Rectangle,
        glyphs:         GlyphInfo,
    }, "Font", 48n>;
}

enum GlfwKeyMapping {
    Space =          32,
    Quote =          39,
    Comma =          44,
    Minus =          45,
    Period =         46,
    Slash =          47,
    Digit0 =         48,
    Digit1 =         49,
    Digit2 =         50,
    Digit3 =         51,
    Digit4 =         52,
    Digit5 =         53,
    Digit6 =         54,
    Digit7 =         55,
    Digit8 =         56,
    Digit9 =         57,
    Semicolon =      59,
    Equal =          61,
    KeyA =           65,
    KeyB =           66,
    KeyC =           67,
    KeyD =           68,
    KeyE =           69,
    KeyF =           70,
    KeyG =           71,
    KeyH =           72,
    KeyI =           73,
    KeyJ =           74,
    KeyK =           75,
    KeyL =           76,
    KeyM =           77,
    KeyN =           78,
    KeyO =           79,
    KeyP =           80,
    KeyQ =           81,
    KeyR =           82,
    KeyS =           83,
    KeyT =           84,
    KeyU =           85,
    KeyV =           86,
    KeyW =           87,
    KeyX =           88,
    KeyY =           89,
    KeyZ =           90,
    BracketLeft =    91,
    Backslash =      92,
    BracketRight =   93,
    Backquote =      96,
    //  GLFW_KEY_WORLD_1   161 /* non-US #1 */
    //  GLFW_KEY_WORLD_2   162 /* non-US #2 */
    Escape =         256,
    Enter =          257,
    Tab =            258,
    Backspace =      259,
    Insert =         260,
    Delete =         261,
    ArrowRight =     262,
    ArrowLeft =      263,
    ArrowDown =      264,
    ArrowUp =        265,
    PageUp =         266,
    PageDown =       267,
    Home =           268,
    End =            269,
    CapsLock =       280,
    ScrollLock =     281,
    NumLock =        282,
    PrintScreen =    283,
    Pause =          284,
    F1 =             290,
    F2 =             291,
    F3 =             292,
    F4 =             293,
    F5 =             294,
    F6 =             295,
    F7 =             296,
    F8 =             297,
    F9 =             298,
    F10 =            299,
    F11 =            300,
    F12 =            301,
    F13 =            302,
    F14 =            303,
    F15 =            304,
    F16 =            305,
    F17 =            306,
    F18 =            307,
    F19 =            308,
    F20 =            309,
    F21 =            310,
    F22 =            311,
    F23 =            312,
    F24 =            313,
    F25 =            314,
    NumPad0 =        320,
    NumPad1 =        321,
    NumPad2 =        322,
    NumPad3 =        323,
    NumPad4 =        324,
    NumPad5 =        325,
    NumPad6 =        326,
    NumPad7 =        327,
    NumPad8 =        328,
    NumPad9 =        329,
    NumpadDecimal =  330,
    NumpadDivide =   331,
    NumpadMultiply = 332,
    NumpadSubtract = 333,
    NumpadAdd =      334,
    NumpadEnter =    335,
    NumpadEqual =    336,
    ShiftLeft =      340,
    ControlLeft =    341,
    AltLeft =        342,
    MetaLeft =       343,
    ShiftRight =     344,
    ControlRight =   345,
    AltRight =       346,
    MetaRight =      347,
    ContextMenu =    348,
    //  GLFW_KEY_LAST   GLFW_KEY_MENU
}

export function make_environment(env: RaylibTs) {
    return new Proxy(env, {
        get(target, prop, receiver) {
            if (env[prop as keyof RaylibTs] !== undefined) {
                // TODO: Revisit this
                return (env[prop as keyof RaylibTs] as any).bind(env);
            }
            return (...args: any[]) => {
                throw new Error(`NOT IMPLEMENTED: ${prop as string} ${args}`);
            }
        }
    });
}


// let iota = 0 as int;
export const LOG_ALL     = 0 as int; // Display all logs
export const LOG_TRACE   = 1 as int; // Trace logging, intended for internal use only
export const LOG_DEBUG   = 2 as int; // Debug logging, used for internal debugging, it should be disabled on release builds
export const LOG_INFO    = 3 as int; // Info logging, used for program execution info
export const LOG_WARNING = 4 as int; // Warning logging, used on recoverable failures
export const LOG_ERROR   = 5 as int; // Error logging, used on unrecoverable failures
export const LOG_FATAL   = 6 as int; // Fatal logging, used to abort program: exit(EXIT_FAILURE)
export const LOG_NONE    = 7 as int; // Disable logging
export type LogLevel =  0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

type RaylibTsExports = {
    // Exports can contain anything, but this is what we use here.
    memory: WebAssembly.Memory,
    main: () => int;
    __indirect_function_table: WebAssembly.Table  
}

type bool   = ct.bool;
type int    = ct.int;
type float  = ct.float;
type ptr<T> = ct.ptr<T>;

export class RaylibTs {
    // TODO: We stole the font from the website
    // (https://raylib.com/) and it's slightly different than
    // the one that is "baked" into Raylib library itself. To
    // account for the differences we scale the size with a
    // magical factor.
    //
    // It would be nice to have a better approach...
    #FONT_SCALE_MAGIC = 0.65;

    previous!: float
    exports!: RaylibTsExports;
    ctx!: CanvasRenderingContext2D
    dt!: float
    targetFPS!: int
    entryFunction!: VoidFunction;
    prevPressedKeyState!: Set<GlfwKeyMapping>
    currentPressedKeyState!: Set<GlfwKeyMapping>
    currentMouseWheelMoveState!: float
    currentMousePosition!: rl.Vector2
    images!: HTMLImageElement[]
    quit!: bool

    #reset() {
        this.previous = 0;
        this.exports = undefined as any;
        this.ctx = {} as CanvasRenderingContext2D;
        this.dt = 0;
        this.targetFPS = 60 as int;
        this.entryFunction = () => { console.error("RaylibTs.entryFunction is being called without a proper entrypoint - this is BAD!") };
        this.prevPressedKeyState = new Set();
        this.currentPressedKeyState = new Set();
        this.currentMouseWheelMoveState = 0;
        this.currentMousePosition = { x: 0, y: 0 } as rl.Vector2;
        this.images = [];
        this.quit = false;
    }

    constructor() {
        this.#reset();
    }

    stop() {
        this.quit = true;
    }

    async startExports({ exports, canvasId }: { exports: RaylibTsExports, canvasId: string }) {
        console.log(exports);

        if (this.exports !== undefined) {
            console.error("The game is already running. Please stop() it first.");
            return;
        }

        const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
        this.ctx = canvas.getContext("2d")!;
        if (this.ctx === null) {
            throw new Error("Could not create 2d canvas context");
        }

        this.exports = exports;

        const keyDown = (e: KeyboardEvent) => {
            this.currentPressedKeyState.add(glfwKeyMapping[e.code as keyof typeof glfwKeyMapping]);
        };
        const keyUp = (e: KeyboardEvent) => {
            this.currentPressedKeyState.delete(glfwKeyMapping[e.code as keyof typeof glfwKeyMapping]);
        };
        const wheelMove = (e: WheelEvent) => {
          this.currentMouseWheelMoveState = Math.sign(-e.deltaY);
        };
        const mouseMove = (e: MouseEvent) => {
            this.currentMousePosition = {x: e.clientX, y: e.clientY} as rl.Vector2;
        };
        window.addEventListener("keydown", keyDown);
        window.addEventListener("keyup", keyUp);
        window.addEventListener("wheel", wheelMove);
        window.addEventListener("mousemove", mouseMove);

        this.exports.main();
        const next = (timestamp: float) => {
            if (this.quit) {
                this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
                window.removeEventListener("keydown", keyDown);
                this.#reset()
                return;
            }
            this.dt = (timestamp - this.previous)/1000.0;
            this.previous = timestamp;
            this.entryFunction();
            window.requestAnimationFrame(next);
        };
        window.requestAnimationFrame((timestamp) => {
            this.previous = timestamp;
            window.requestAnimationFrame(next);
        });
    }

    async start({ wasmPath, canvasId }
        : { wasmPath: string, canvasId: string }) {
        let wasm = await WebAssembly.instantiateStreaming(fetch(wasmPath), {
            // TODO: Look into this type
            env: make_environment(this) as any
        });

        this.startExports( {
            exports: wasm.instance.exports as RaylibTsExports,
            canvasId,
        });
    }

    async startBuffer({ wasmBuffer, canvasId } 
        : { wasmBuffer: ArrayBuffer, canvasId: string }) {
        let wasm = await WebAssembly.instantiate(wasmBuffer, {
            // TODO: Look into this type
            env: make_environment(this) as any
        });

        this.startExports( {
            exports: wasm.instance.exports as RaylibTsExports,
            canvasId,
        });
    }

    InitWindow(width: int, height: int, title_ptr: ct.string_ptr) {
        this.ctx.canvas.width = width;
        this.ctx.canvas.height = height;
        const buffer = this.exports.memory.buffer;
        document.title = cstr_by_ptr(buffer, title_ptr);
    }

    WindowShouldClose() {
        return false;
    }

    SetTargetFPS(fps: int) {
        console.log(`The game wants to run at ${fps} FPS, but in Web we gonna just ignore it.`);
        this.targetFPS = fps;
    }

    GetScreenWidth() {
        return this.ctx.canvas.width;
    }

    GetScreenHeight() {
        return this.ctx.canvas.height;
    }

    GetFrameTime() {
        // TODO: This is a stopgap solution to prevent sudden jumps in dt when the user switches to a differen tab.
        // We need a proper handling of Target FPS here.
        return Math.min(this.dt, 1.0/this.targetFPS);
    }

    BeginDrawing() {}

    EndDrawing() {
        this.prevPressedKeyState.clear();
        this.prevPressedKeyState = new Set(this.currentPressedKeyState);
        this.currentMouseWheelMoveState = 0.0;
    }

    DrawCircleV(center_ptr: ptr<rl.Vector2>, radius: float, color_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const [x, y] = new Float32Array(buffer, center_ptr, 2);
        const [r, g, b, a] = new Uint8Array(buffer, color_ptr, 4);
        const color = color_hex_unpacked(r, g, b, a);
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, 2*Math.PI, false);
        this.ctx.fillStyle = color;
        this.ctx.fill();
    }

    ClearBackground(color_ptr: ptr<rl.Color>) {
        this.ctx.fillStyle = getColorFromMemory(this.exports.memory.buffer, color_ptr);
        this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    }

    // RLAPI void DrawText(const char *text, int posX, int posY, int fontSize, Color color);       // Draw text (using default font)
    DrawText(text_ptr: ct.string_ptr, posX: int, posY: int, fontSize: int, color_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const text = cstr_by_ptr(buffer, text_ptr);
        const color = getColorFromMemory(buffer, color_ptr);
        // TODO: Branded types don't work with op-assign operators??
        // fontSize *= this.#FONT_SCALE_MAGIC as int
        fontSize = fontSize * this.#FONT_SCALE_MAGIC as int;
        this.ctx.fillStyle = color;
        // TODO: since the default font is part of Raylib the css that defines it should be located in raylib.js and not in index.html
        this.ctx.font = `${fontSize}px grixel`;

        const lines = text.split('\n');
        for (var i = 0; i < lines.length; i++) {
            this.ctx.fillText(lines[i], posX, posY + fontSize + (i * fontSize));
        }
    }

    // RLAPI void DrawRectangle(int posX, int posY, int width, int height, Color color);                        // Draw a color-filled rectangle
    DrawRectangle(posX: int, posY: int, width: int, height: int, color_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const color = getColorFromMemory(buffer, color_ptr);
        this.ctx.fillStyle = color;
        this.ctx.fillRect(posX, posY, width, height);
    }

    DrawRectangleV(position_ptr: ptr<rl.Vector2>, size_ptr: ptr<rl.Vector2>, color_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const color = getColorFromMemory(buffer, color_ptr);
        const position = new Float32Array(buffer, position_ptr, 2);
        const size = new Float32Array(buffer, size_ptr, 2);
        this.ctx.fillStyle = color;
        this.ctx.fillRect(position[0], position[1], size[0], size[1]);
    }

    IsKeyPressed(key: GlfwKeyMapping) {
        return !this.prevPressedKeyState.has(key) && this.currentPressedKeyState.has(key);
    }
    IsKeyDown(key: GlfwKeyMapping) {
        return this.currentPressedKeyState.has(key);
    }
    GetMouseWheelMove() {
      return this.currentMouseWheelMoveState;
    }
    IsGestureDetected() {
        return false;
    }

    TextFormat(... args: any[]){ 
        // TODO: Implement printf style formatting for TextFormat
        return args[0];
    }

    TraceLog(logLevel: LogLevel, text_ptr: ct.string_ptr, ... args: any[]) {
        // TODO: Implement printf style formatting for TraceLog
        const buffer = this.exports.memory.buffer;
        const text = cstr_by_ptr(buffer, text_ptr);
        switch(logLevel) {
        case LOG_ALL:     console.log(`ALL: ${text} ${args}`);     break;
        case LOG_TRACE:   console.log(`TRACE: ${text} ${args}`);   break;
        case LOG_DEBUG:   console.log(`DEBUG: ${text} ${args}`);   break;
        case LOG_INFO:    console.log(`INFO: ${text} ${args}`);    break;
        case LOG_WARNING: console.log(`WARNING: ${text} ${args}`); break;
        case LOG_ERROR:   console.log(`ERROR: ${text} ${args}`);   break;
        case LOG_FATAL:   throw new Error(`FATAL: ${text}`);
        case LOG_NONE:    console.log(`NONE: ${text} ${args}`);    break;
        }
    }

    GetMousePosition(result_ptr: ptr<2n>) {
        const bcrect = this.ctx.canvas.getBoundingClientRect();
        const x = this.currentMousePosition.x - bcrect.left;
        const y = this.currentMousePosition.y - bcrect.top;

        const buffer = this.exports.memory.buffer;
        new Float32Array(buffer, result_ptr, 2).set([x, y]);
    }

    CheckCollisionPointRec(point_ptr: ptr<rl.Vector2>, rec_ptr: ptr<rl.Rectangle>) {
        const buffer = this.exports.memory.buffer;
        const [x, y] = new Float32Array(buffer, point_ptr, 2);
        const [rx, ry, rw, rh] = new Float32Array(buffer, rec_ptr, 4);
        return ((x >= rx) && x <= (rx + rw) && (y >= ry) && y <= (ry + rh));
    }

    Fade(result_ptr: ptr<rl.Color>, color_ptr: ptr<rl.Color>, alpha: float) {
        const buffer = this.exports.memory.buffer;
        const [r, g, b, _] = new Uint8Array(buffer, color_ptr, 4);
        const newA = Math.max(0, Math.min(255, 255.0*alpha));
        new Uint8Array(buffer, result_ptr, 4).set([r, g, b, newA]);
    }

    DrawRectangleRec(rec_ptr: ptr<rl.Rectangle>, color_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const [x, y, w, h] = new Float32Array(buffer, rec_ptr, 4);
        const color = getColorFromMemory(buffer, color_ptr);
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, w, h);
    }

    DrawRectangleLinesEx(rec_ptr: ptr<rl.Rectangle>, lineThick: float, color_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const [x, y, w, h] = new Float32Array(buffer, rec_ptr, 4);
        const color = getColorFromMemory(buffer, color_ptr);
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineThick;
        this.ctx.strokeRect(x + lineThick/2, y + lineThick/2, w - lineThick, h - lineThick);
    }

    MeasureText(text_ptr: ct.string_ptr, fontSize: int) {
        const buffer = this.exports.memory.buffer;
        const text = cstr_by_ptr(buffer, text_ptr);
        // TODO: Branded types don't work with op-assign operators??
        // fontSize *= this.#FONT_SCALE_MAGIC as int;
        fontSize = fontSize * this.#FONT_SCALE_MAGIC as int;
        this.ctx.font = `${fontSize}px grixel`;
        return this.ctx.measureText(text).width;
    }

    TextSubtext(text_ptr: ct.string_ptr, position: int, length: int) {
        const buffer = this.exports.memory.buffer;
        const text = cstr_by_ptr(buffer, text_ptr);
        const subtext = text.substring(position, length);

        var bytes = new Uint8Array(buffer, 0, subtext.length+1);
        for(var i = 0; i < subtext.length; i++) {
            bytes[i] = subtext.charCodeAt(i);
        }
        bytes[subtext.length] = 0;

        return bytes;
    }

    // RLAPI Texture2D LoadTexture(const char *fileName);
    LoadTexture(result_ptr: ptr<rl.Texture2D>, filename_ptr: ct.string_ptr) {
        const buffer = this.exports.memory.buffer;
        const filename = cstr_by_ptr(buffer, filename_ptr);

        var result = new Uint32Array(buffer, result_ptr, 5)
        var img = new Image();
        img.src = filename;
        this.images.push(img);

        result[0] = this.images.indexOf(img);
        // TODO: get the true width and height of the image
        result[1] = 256; // width
        result[2] = 256; // height
        result[3] = 1; // mipmaps
        result[4] = 7; // format PIXELFORMAT_UNCOMPRESSED_R8G8B8A8

        return result;
    }

    // RLAPI void DrawTexture(Texture2D texture, int posX, int posY, Color tint);
    DrawTexture(texture_ptr: ptr<rl.Texture>, posX: int, posY: int, color_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const [id, width, height, mipmaps, format] = new Uint32Array(buffer, texture_ptr, 5);
        // // TODO: implement tinting for DrawTexture
        // const tint = getColorFromMemory(buffer, color_ptr);

        this.ctx.drawImage(this.images[id], posX, posY);
    }

    // TODO: codepoints are not implemented
    LoadFontEx(result_ptr: rl.Font, fileName_ptr: ct.string_ptr /*, fontSize, codepoints, codepointCount*/) {
        const buffer = this.exports.memory.buffer;
        const fileName = cstr_by_ptr(buffer, fileName_ptr);
        // TODO: dynamically generate the name for the font
        // Support more than one custom font
        const font = new FontFace("myfont", `url(${fileName})`);
        document.fonts.add(font);
        font.load();
    }

    GenTextureMipmaps() {}
    SetTextureFilter() {}

    MeasureTextEx(result_ptr: ptr<int>, font: rl.Font, text_ptr: ct.string_ptr, fontSize: int, spacing: float) {
        const buffer = this.exports.memory.buffer;
        const text = cstr_by_ptr(buffer, text_ptr);
        const result = new Float32Array(buffer, result_ptr, 2);
        this.ctx.font = fontSize+"px myfont";
        const metrics = this.ctx.measureText(text)
        result[0] = metrics.width;
        result[1] = fontSize;
    }

    DrawTextEx(font: rl.Font, text_ptr: ct.string_ptr, position_ptr: ptr<rl.Vector2>, fontSize: int, spacing: float, tint_ptr: ptr<rl.Color>) {
        const buffer = this.exports.memory.buffer;
        const text = cstr_by_ptr(buffer, text_ptr);
        const [posX, posY] = new Float32Array(buffer, position_ptr, 2);
        const tint = getColorFromMemory(buffer, tint_ptr);
        this.ctx.fillStyle = tint;
        this.ctx.font = fontSize+"px myfont";
        this.ctx.fillText(text, posX, posY + fontSize);
    }

    GetRandomValue(min: int, max: int) {
        return min + Math.floor(Math.random()*(max - min + 1));
    }

    ColorFromHSV(result_ptr: ptr<rl.Color>, hue: float, saturation: float, value: float) {
        const buffer = this.exports.memory.buffer;
        const result = new Uint8Array(buffer, result_ptr, 4);

        // Red channel
        let k = (5.0 + hue/60.0)%6;
        let t = 4.0 - k;
        k = (t < k)? t : k;
        k = (k < 1)? k : 1;
        k = (k > 0)? k : 0;
        result[0] = Math.floor((value - value*saturation*k)*255.0);

        // Green channel
        k = (3.0 + hue/60.0)%6;
        t = 4.0 - k;
        k = (t < k)? t : k;
        k = (k < 1)? k : 1;
        k = (k > 0)? k : 0;
        result[1] = Math.floor((value - value*saturation*k)*255.0);

        // Blue channel
        k = (1.0 + hue/60.0)%6;
        t = 4.0 - k;
        k = (t < k)? t : k;
        k = (k < 1)? k : 1;
        k = (k > 0)? k : 0;
        result[2] = Math.floor((value - value*saturation*k)*255.0);

        result[3] = 255;
    }

    raylib_js_set_entry(entry: ptr<VoidFunction>) {
        this.entryFunction = this.exports.__indirect_function_table.get(entry);
    }
}

export const glfwKeyMapping = Object.freeze({
    "Space":          32,
    "Quote":          39,
    "Comma":          44,
    "Minus":          45,
    "Period":         46,
    "Slash":          47,
    "Digit0":         48,
    "Digit1":         49,
    "Digit2":         50,
    "Digit3":         51,
    "Digit4":         52,
    "Digit5":         53,
    "Digit6":         54,
    "Digit7":         55,
    "Digit8":         56,
    "Digit9":         57,
    "Semicolon":      59,
    "Equal":          61,
    "KeyA":           65,
    "KeyB":           66,
    "KeyC":           67,
    "KeyD":           68,
    "KeyE":           69,
    "KeyF":           70,
    "KeyG":           71,
    "KeyH":           72,
    "KeyI":           73,
    "KeyJ":           74,
    "KeyK":           75,
    "KeyL":           76,
    "KeyM":           77,
    "KeyN":           78,
    "KeyO":           79,
    "KeyP":           80,
    "KeyQ":           81,
    "KeyR":           82,
    "KeyS":           83,
    "KeyT":           84,
    "KeyU":           85,
    "KeyV":           86,
    "KeyW":           87,
    "KeyX":           88,
    "KeyY":           89,
    "KeyZ":           90,
    "BracketLeft":    91,
    "Backslash":      92,
    "BracketRight":   93,
    "Backquote":      96,
    //  GLFW_KEY_WORLD_1   161 /* non-US #1 */
    //  GLFW_KEY_WORLD_2   162 /* non-US #2 */
    "Escape":         256,
    "Enter":          257,
    "Tab":            258,
    "Backspace":      259,
    "Insert":         260,
    "Delete":         261,
    "ArrowRight":     262,
    "ArrowLeft":      263,
    "ArrowDown":      264,
    "ArrowUp":        265,
    "PageUp":         266,
    "PageDown":       267,
    "Home":           268,
    "End":            269,
    "CapsLock":       280,
    "ScrollLock":     281,
    "NumLock":        282,
    "PrintScreen":    283,
    "Pause":          284,
    "F1":             290,
    "F2":             291,
    "F3":             292,
    "F4":             293,
    "F5":             294,
    "F6":             295,
    "F7":             296,
    "F8":             297,
    "F9":             298,
    "F10":            299,
    "F11":            300,
    "F12":            301,
    "F13":            302,
    "F14":            303,
    "F15":            304,
    "F16":            305,
    "F17":            306,
    "F18":            307,
    "F19":            308,
    "F20":            309,
    "F21":            310,
    "F22":            311,
    "F23":            312,
    "F24":            313,
    "F25":            314,
    "NumPad0":        320,
    "NumPad1":        321,
    "NumPad2":        322,
    "NumPad3":        323,
    "NumPad4":        324,
    "NumPad5":        325,
    "NumPad6":        326,
    "NumPad7":        327,
    "NumPad8":        328,
    "NumPad9":        329,
    "NumpadDecimal":  330,
    "NumpadDivide":   331,
    "NumpadMultiply": 332,
    "NumpadSubtract": 333,
    "NumpadAdd":      334,
    "NumpadEnter":    335,
    "NumpadEqual":    336,
    "ShiftLeft":      340,
    "ControlLeft" :   341,
    "AltLeft":        342,
    "MetaLeft":       343,
    "ShiftRight":     344,
    "ControlRight":   345,
    "AltRight":       346,
    "MetaRight":      347,
    "ContextMenu":    348,
    //  GLFW_KEY_LAST   GLFW_KEY_MENU
})

export function cstrlen(mem: Uint8Array, ptr: ct.string_ptr) {
    let len = 0;
    while (mem[ptr] != 0) {
        len++;
        ptr++;
    }
    return len;
}

export function cstr_by_ptr(mem_buffer: ArrayBuffer, ptr: ct.string_ptr) {
    const mem = new Uint8Array(mem_buffer);
    const len = cstrlen(mem, ptr);
    const bytes = new Uint8Array(mem_buffer, ptr, len);
    return new TextDecoder().decode(bytes);
}

export function color_hex_unpacked(_r: float, _g: float, _b: float, _a: float) {
    const r: string = _r.toString(16).padStart(2, '0');
    const g: string = _g.toString(16).padStart(2, '0');
    const b: string = _b.toString(16).padStart(2, '0');
    const a: string = _a.toString(16).padStart(2, '0');
    return "#"+r+g+b+a;
}

export function color_hex(color: int) {
    const r = ((color>>(0*8))&0xFF).toString(16).padStart(2, '0');
    const g = ((color>>(1*8))&0xFF).toString(16).padStart(2, '0');
    const b = ((color>>(2*8))&0xFF).toString(16).padStart(2, '0');
    const a = ((color>>(3*8))&0xFF).toString(16).padStart(2, '0');
    return "#"+r+g+b+a;
}

export function getColorFromMemory(buffer: ArrayBuffer, color_ptr: ptr<rl.Color>) {
    const [r, g, b, a] = new Uint8Array(buffer, color_ptr, 4);
    return color_hex_unpacked(r, g, b, a);
}
