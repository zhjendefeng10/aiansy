
篡改猴 by Jan Biniok
v5.4.0
	
AI股票分析助手
by NULLUSER
1
// ==UserScript==
2
// @name         AI股票分析助手
3
// @namespace    http://tampermonkey.net/
4
// @version      3.5
5
// @description  使用AI服务进行股票分析，增加历史记录和设置界面
6
// @author       NULLUSER
7
// @match        https://quote.eastmoney.com/*
8
// @require      https://cdn.jsdelivr.net/npm/showdown@2.1.0/dist/showdown.min.js
9
// @grant        GM_xmlhttpRequest
10
// @grant        GM_addStyle
11
// @grant        GM_getValue
12
// @grant        GM_setValue
13
// @grant        GM_registerMenuCommand
14
// @updateURL    https://safe-starfish-86.deno.dev/script.js
15
// @downloadURL  https://safe-starfish-86.deno.dev/script.js
16
// ==/UserScript==
17
​
18
(function() {
19
    'use strict';
20
​
21
    // ---------------------  CONFIGURATION  ---------------------
22
​
23
    // Deno 服务地址
24
    const DENO_SERVER_URL = 'https://works.shatang.me'; // 替换为你的 Deno 服务地址
25
    const S_version = GM_info.script.version;
26
​
27
    // 功能 Work ID
28
    let ANALYSIS_WORK_ID = GM_getValue('ANALYSIS_WORK_ID', '02');; // 初始化的ID
29
​
30
    // 样式常量
31
    const CONTAINER_WIDTH = '350px';
32
    const MAX_CONTAINER_HEIGHT_PERCENT = 0.8;
33
    const BORDER_RADIUS = '10px';
34
    const FONT_FAMILY = 'Arial, sans-serif';
35
    const BOX_SHADOW = '0 5px 15px rgba(0, 0, 0, 0.2)';
36
    const BUTTON_TOP_RIGHT_MARGIN = '40px';
37
    const CONTAINER_RIGHT_MARGIN = '40px';
38
    const CONTAINER_TOP_OFFSET = '10px';
39
    const SECTION_MARGIN_BOTTOM = '15px';
40
    const HEADING_COLOR = '#CBD5E1';
41
    const TEXT_COLOR = '#94A3B8';
42
​
43
    // 历史数据存储数量
44
    const HISTORY_DATA_COUNT = 10;
45
​
46
    // ---------------------  STATE MANAGEMENT  ---------------------
47
​
48
    // 默认API KEY和 MODEL (从 GM_getValue 读取)
49
    let GEMINI_API_KEY = GM_getValue('GEMINI_API_KEY', '');
50
    let GEMINI_MODEL = GM_getValue('GEMINI_MODEL', '');
51
    let SHOW_URL = ''; // 用于存储从 /query 获取的 showurl, 用于显示
52
    let analysisContainer; // 在全局作用域中定义 analysisContainer
53
​
54
    // ---------------------  STYLING (CSS-in-JS)  ---------------------
55
    // 预先创建样式字符串 (提高性能)
56
    const styleString = `
57
        /* 全局样式 */
58
        body { font-family: ${FONT_FAMILY}; }
59
​
60
        #analysis-container {
61
            position: fixed;
62
            top: calc(${BUTTON_TOP_RIGHT_MARGIN} + ${CONTAINER_TOP_OFFSET} + 40px);
63
            right: ${CONTAINER_RIGHT_MARGIN};
64
            width: ${CONTAINER_WIDTH};
65
            max-height: ${window.innerHeight * MAX_CONTAINER_HEIGHT_PERCENT}px;
66
            background-color: rgba(30, 41, 59, 0.9);
67
            color: ${TEXT_COLOR};
68
            z-index: 1000;
69
            padding: 20px;
70
            overflow-y: auto;
71
            word-wrap: break-word;
72
            word-break: break-all;
73
            box-shadow: ${BOX_SHADOW};
74
            border-radius: ${BORDER_RADIUS};
75
            transition: all 0.3s ease;
Tam - Your service bot

Do you need help syncing all your installed scripts to another browser?
禁用
Tampermonkey Bot