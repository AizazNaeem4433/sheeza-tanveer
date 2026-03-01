import { type SchemaTypeDefinition } from 'sanity'
import { category } from '../schema/category'
import { project } from '../schema/project'
import { certification } from '../schema/certification'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    project, category, certification
  ],
}
