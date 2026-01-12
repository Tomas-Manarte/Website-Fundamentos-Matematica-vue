<template>
  <div v-if="show" class="reference-item">
    <div class="reference-content" v-html="citationText"></div>
    <div class="reference-actions">
      <button class="btn btn-sm btn-outline-secondary" @click="copyReference" title="Copiar referência">
        <i class="bi bi-clipboard"></i>
      </button>
      <a v-if="doi" :href="'https://doi.org/' + doi" target="_blank" class="btn btn-sm btn-outline-primary" title="Abrir DOI">
        <i class="bi bi-link-45deg"></i>
      </a>
      <a v-else-if="url" :href="url" target="_blank" class="btn btn-sm btn-outline-primary" title="Abrir link">
        <i class="bi bi-link-45deg"></i>
      </a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Reference',
  emits: ['reference-copied'],
  props: {
    authors: {
      type: [String, Array],
      required: true
    },
    year: {
      type: [String, Number],
      required: true
    },
    title: {
      type: String,
      required: true
    },
    journal: {
      type: String,
      default: ''
    },
    volume: {
      type: [String, Number],
      default: ''
    },
    issue: {
      type: [String, Number],
      default: ''
    },
    pages: {
      type: String,
      default: ''
    },
    publisher: {
      type: String,
      default: ''
    },
    city: {
      type: String,
      default: ''
    },
    doi: {
      type: String,
      default: ''
    },
    url: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: 'article',
      validator: value => ['article', 'book', 'chapter', 'conference', 'thesis', 'website'].includes(value)
    },
    style: {
      type: String,
      default: 'apa',
      validator: value => ['apa', 'mla', 'chicago', 'vancouver'].includes(value)
    }
    ,
    show: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    formattedAuthors() {
      if (typeof this.authors === 'string') {
        return this.authors;
      }
      if (Array.isArray(this.authors)) {
        if (this.authors.length === 1) {
          return this.authors[0];
        } else if (this.authors.length === 2) {
          return this.authors.join(' & ');
        } else {
          return this.authors.slice(0, -1).join(', ') + ', & ' + this.authors[this.authors.length - 1];
        }
      }
      return '';
    },
    citationText() {
      switch (this.style) {
        case 'apa':
          return this.formatAPA();
        case 'mla':
          return this.formatMLA();
        case 'chicago':
          return this.formatChicago();
        case 'vancouver':
          return this.formatVancouver();
        default:
          return this.formatAPA();
      }
    },
    shortCitation() {
      if (typeof this.authors === 'string') {
        const firstAuthor = this.authors.split(',')[0].split(' & ')[0];
        return `${firstAuthor}, ${this.year}`;
      } else if (Array.isArray(this.authors)) {
        const firstAuthor = this.authors[0];
        if (this.authors.length > 1) {
          return `${firstAuthor} et al., ${this.year}`;
        }
        return `${firstAuthor}, ${this.year}`;
      }
      return `${this.year}`;
    }
  },
  methods: {
    formatAPA() {
      let citation = `${this.formattedAuthors} (${this.year}). `;
      if (this.type === 'article') {
        citation += `${this.title}. `;
        if (this.journal) {
          citation += `<em>${this.journal}</em>`;
          if (this.volume) citation += `, ${this.volume}`;
          if (this.issue) citation += `(${this.issue})`;
          if (this.pages) citation += `, ${this.pages}`;
          citation += '.';
        }
      } else if (this.type === 'book') {
        citation += `<em>${this.title}</em>. `;
        if (this.city) citation += `${this.city}: `;
        if (this.publisher) citation += `${this.publisher}.`;
      }
      if (this.doi) {
        citation += ` https://doi.org/${this.doi}`;
      } else if (this.url) {
        citation += ` ${this.url}`;
      }
      return citation;
    },
    formatMLA() {
      let citation = `${this.formattedAuthors}. `;
      citation += `"${this.title}." `;
      if (this.journal) {
        citation += `<em>${this.journal}</em>`;
        if (this.volume) citation += `, vol. ${this.volume}`;
        if (this.issue) citation += `, no. ${this.issue}`;
        citation += `, ${this.year}`;
        if (this.pages) citation += `, pp. ${this.pages}`;
        citation += '.';
      }
      return citation;
    },
    formatChicago() {
      let citation = `${this.formattedAuthors}. `;
      citation += `"${this.title}." `;
      if (this.journal) {
        citation += `<em>${this.journal}</em> `;
        if (this.volume) citation += `${this.volume}`;
        if (this.issue) citation += `, no. ${this.issue}`;
        citation += ` (${this.year})`;
        if (this.pages) citation += `: ${this.pages}`;
        citation += '.';
      }
      return citation;
    },
    formatVancouver() {
      let citation = `${this.formattedAuthors}. `;
      citation += `${this.title}. `;
      if (this.journal) {
        citation += `${this.journal}. `;
        citation += `${this.year}`;
        if (this.volume) citation += `;${this.volume}`;
        if (this.issue) citation += `(${this.issue})`;
        if (this.pages) citation += `:${this.pages}`;
        citation += '.';
      }
      return citation;
    },
    copyReference() {
      const textToCopy = this.citationText.replace(/<[^>]*>/g, '');
      navigator.clipboard.writeText(textToCopy).then(() => {
        this.$emit('reference-copied', textToCopy);
      });
    }
  }
}
</script>

<!-- styles are defined globally in css/advanced-components.css -->
