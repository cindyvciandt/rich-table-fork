import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  type: 'document',
  name: 'myRichTableDocument',
  title: 'My Rich Table Document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'myRichTable',
      title: 'My Rich Table',
      type: 'richTable',
    }),
    defineField({
      name: 'portableText',
      title: 'Portable Text with Rich Table',
      type: 'array',
      of: [
        defineArrayMember({type: 'block'}),
        defineArrayMember({
          name: 'richTableBlock',
          title: 'Rich Table Block',
          type: 'richTableBlock',
        }),
      ],
    }),
    defineField({
      name: 'portableTextTest',
      title: 'Portable Text Test',
      type: 'wwwPortableText',
    }),
  ],
})
