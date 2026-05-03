(function() {
    try {
        // 1. 创建样式 (使用CSS实现全屏覆盖和居中，无需JS计算宽高)
        var css = `
            #loading_mask_layer {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                min-width: 80px;
                z-index: 9999;
                background: transparent;
                opacity: 0.96;
                filter: alpha(opacity=96); /* 兼容旧版IE */
                text-align: center; /* 利用文本对齐实现水平居中 */
            }
            #loading_inner_box {
                display: inline-block; /* 使div自适应内容宽度 */
                margin-top: 100px;
                height: 33px;
                line-height: 33px;
                padding: 1px;
                background: transparent;
                font-size: 12px;
                font-family: Tahoma, Verdana, 宋体;
                font-weight: normal;
                color: #333333;
                cursor: wait;
            }
        `;
        
        // 2. 注入样式到头部
        var style = document.createElement('style');
        if (style.styleSheet) { // IE兼容
            style.styleSheet.cssText = css;
        } else {
            style.appendChild(document.createTextNode(css));
        }
        var head = document.getElementsByTagName('head')[0];
        if (head) head.appendChild(style);

        // 3. 创建遮罩层 DOM 结构
        var maskDiv = document.createElement('div');
        maskDiv.id = 'loading_mask_layer';
        
        var innerDiv = document.createElement('div');
        innerDiv.id = 'loading_inner_box';
        innerDiv.innerHTML = '正在加载...'; // 如不需要文字可留空      
        maskDiv.appendChild(innerDiv);

        // 4. 将遮罩层插入到页面中
        // 尝试插入到 body，如果 body 未加载则插入到 documentElement (html标签)
        // 这样在 head 中引用时也能立即显示
        var root = document.body || document.documentElement;
        root.appendChild(maskDiv);

        // 5. 绑定加载完成事件 (使用 addEventListener 避免覆盖其他 onload 事件)
        var removeMask = function() {
            var el = document.getElementById('loading_mask_layer');
            if (el && el.parentNode) {
                el.parentNode.removeChild(el);
            }
        };

        if (window.addEventListener) {
            window.addEventListener('load', removeMask, false);
        } else if (window.attachEvent) { // 兼容旧版IE
            window.attachEvent('onload', removeMask);
        } else {
            window.onload = removeMask; // 最终回退方案
        }
    } catch (err) {
        console.log("Loading mask error:", err);
    }
})();

