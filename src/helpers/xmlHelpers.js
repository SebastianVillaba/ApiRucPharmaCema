
export const normalizeXML = (xml) => {
    xml = xml.split('\r\n').join('');
    xml = xml.split('\n').join('');
    xml = xml.split('\t').join('');
    xml = xml.split('   ').join('');
    xml = xml.split('>  <').join('><');
    xml = xml.split('> <').join('><');
    xml = xml.replace(/\r?\n|\r/g, '');
    return xml;
}