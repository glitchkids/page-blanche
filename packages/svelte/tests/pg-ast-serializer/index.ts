import { PBSvelteASTSerializer, SvelteASTBuilder } from '../../src';
import { readSveltefile } from '../utils';

const source = readSveltefile();

const serializer = new PBSvelteASTSerializer();
const builder = new SvelteASTBuilder();

const serial = serializer.serializer(source, builder);
console.log(await serializer.print(serial));
const deserial = await serializer.deserializer(serial);
console.log(deserial);
