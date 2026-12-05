'use strict';
var url = require('url');

exports.rewrite = function (body, base, localResource) {
  return body.split(/\r?\n/).map(function (line) {
    var value = line.trim();
    if (!value || value.charAt(0) === '#') return line;
    return localResource(url.resolve(base, value));
  }).join('\n');
};

exports.register = function (record, address) {
  var key = 'hls/' + require('crypto').createHash('sha256').update(address).digest('hex').slice(0, 24);
  if (/\.m3u8(?:\?|$)/i.test(address)) key += '.m3u8';
  else key += '.ts';
  record.resources = record.resources || {};
  record.resourceOrder = record.resourceOrder || [];
  if (!record.resources[key]) record.resourceOrder.push(key);
  record.resources[key] = address;
  while (record.resourceOrder.length > 256) delete record.resources[record.resourceOrder.shift()];
  return key;
};

exports.pipe = function (incoming, outgoing, source, token, record, localBase) {
  var chunks = [], size = 0;
  incoming.on('data', function (chunk) {
    size += chunk.length;
    if (size > 2 * 1024 * 1024) { incoming.destroy(); outgoing.destroy(); return; }
    chunks.push(chunk);
  });
  incoming.on('end', function () {
    if (outgoing.destroyed) return;
    try {
      var body = exports.rewrite(Buffer.concat(chunks).toString('utf8'), source, function (address) {
        return localBase + '/media/' + token + '/' + exports.register(record, address);
      });
      outgoing.end(body);
    } catch (error) {
      outgoing.destroy();
    }
  });
};
