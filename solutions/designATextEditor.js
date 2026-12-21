var TextEditor = function() {
    this.left = [];
    this.right = [];
};

TextEditor.prototype.addText = function(text) {
    for (let i = 0; i < text.length; i++) {
        this.left.push(text[i]);
    }
};

TextEditor.prototype.deleteText = function(k) {
    const del = Math.min(k, this.left.length);
    this.left.length -= del;
    return del;
};

TextEditor.prototype.getLeft = function() {
    const start = Math.max(0, this.left.length - 10);
    return this.left.slice(start).join('');
};

TextEditor.prototype.cursorLeft = function(k) {
    const move = Math.min(k, this.left.length);
    for (let i = 0; i < move; i++) {
        this.right.push(this.left.pop());
    }
    return this.getLeft();
};

TextEditor.prototype.cursorRight = function(k) {
    const move = Math.min(k, this.right.length);
    for (let i = 0; i < move; i++) {
        this.left.push(this.right.pop());
    }
    return this.getLeft();
};
