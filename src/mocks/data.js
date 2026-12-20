// Datos de ejemplo de la biblioteca "Lecturas para Todos".
// Funcionan como la "base de datos" del backend mock (MSW).
// Los ISBN son ficticios, pero tienen dígito verificador válido.

export function buildIsbn(seq) {
  const body = `978956${String(seq).padStart(6, '0')}`;
  const sum = body
    .split('')
    .reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 1 : 3), 0);
  const check = (10 - (sum % 10)) % 10;
  return `${body.slice(0, 3)}-${body.slice(3, 6)}-${body.slice(6, 12)}-${check}`;
}

export const genres = [
  { id: 'novela', name: 'Novela' },
  { id: 'ciencia-ficcion', name: 'Ciencia ficción' },
  { id: 'fantasia', name: 'Fantasía' },
  { id: 'misterio', name: 'Misterio' },
  { id: 'poesia', name: 'Poesía' },
  { id: 'historia', name: 'Historia' },
];

const rawBooks = [
  // Novela (12 títulos: sirve para demostrar el máximo de 10 por género)
  ['La casa de los espíritus', 'Isabel Allende', 'novela', 4],
  ['Cien años de soledad', 'Gabriel García Márquez', 'novela', 5],
  ['Pedro Páramo', 'Juan Rulfo', 'novela', 3],
  ['Rayuela', 'Julio Cortázar', 'novela', 2],
  ['La ciudad y los perros', 'Mario Vargas Llosa', 'novela', 3],
  ['Hijo de ladrón', 'Manuel Rojas', 'novela', 2],
  ['Martín Rivas', 'Alberto Blest Gana', 'novela', 3],
  ['El túnel', 'Ernesto Sabato', 'novela', 2],
  ['Como agua para chocolate', 'Laura Esquivel', 'novela', 3],
  ['La amortajada', 'María Luisa Bombal', 'novela', 2],
  ['Coronación', 'José Donoso', 'novela', 2],
  ['Los detectives salvajes', 'Roberto Bolaño', 'novela', 2],
  // Ciencia ficción
  ['Fahrenheit 451', 'Ray Bradbury', 'ciencia-ficcion', 3],
  ['Un mundo feliz', 'Aldous Huxley', 'ciencia-ficcion', 2],
  ['1984', 'George Orwell', 'ciencia-ficcion', 4],
  ['Fundación', 'Isaac Asimov', 'ciencia-ficcion', 2],
  ['Crónicas marcianas', 'Ray Bradbury', 'ciencia-ficcion', 2],
  ['La invención de Morel', 'Adolfo Bioy Casares', 'ciencia-ficcion', 1],
  // Fantasía
  ['El Hobbit', 'J. R. R. Tolkien', 'fantasia', 3],
  ['Un mago de Terramar', 'Ursula K. Le Guin', 'fantasia', 2],
  ['La historia interminable', 'Michael Ende', 'fantasia', 2],
  ['Alicia en el país de las maravillas', 'Lewis Carroll', 'fantasia', 2],
  ['El principito', 'Antoine de Saint-Exupéry', 'fantasia', 4],
  // Misterio
  ['El nombre de la rosa', 'Umberto Eco', 'misterio', 2],
  ['Asesinato en el Orient Express', 'Agatha Christie', 'misterio', 3],
  ['El sabueso de los Baskerville', 'Arthur Conan Doyle', 'misterio', 2],
  ['La sombra del viento', 'Carlos Ruiz Zafón', 'misterio', 3],
  ['Ficciones', 'Jorge Luis Borges', 'misterio', 2],
  // Poesía
  ['Veinte poemas de amor y una canción desesperada', 'Pablo Neruda', 'poesia', 4],
  ['Desolación', 'Gabriela Mistral', 'poesia', 2],
  ['Poemas y antipoemas', 'Nicanor Parra', 'poesia', 2],
  ['Altazor', 'Vicente Huidobro', 'poesia', 1],
  // Historia
  ['Historia de Chile', 'Francisco Encina', 'historia', 2],
  ['Las venas abiertas de América Latina', 'Eduardo Galeano', 'historia', 3],
  ['Sapiens', 'Yuval Noah Harari', 'historia', 3],
  ['Breve historia del tiempo', 'Stephen Hawking', 'historia', 2],
];

export const books = rawBooks.map(([title, author, genre, totalCopies], i) => ({
  isbn: buildIsbn(i + 1),
  title,
  author,
  genre,
  totalCopies,
}));

export const users = [
  { id: 1, name: 'Camila Rojas', email: 'camila.rojas@correo.cl', memberSince: '2023-03-14' },
  { id: 2, name: 'Matías González', email: 'matias.gonzalez@correo.cl', memberSince: '2022-08-02' },
  { id: 3, name: 'Valentina Muñoz', email: 'valentina.munoz@correo.cl', memberSince: '2024-01-20' },
  { id: 4, name: 'Benjamín Soto', email: 'benjamin.soto@correo.cl', memberSince: '2021-11-05' },
  { id: 5, name: 'Fernanda Contreras', email: 'fernanda.contreras@correo.cl', memberSince: '2025-05-11' },
  { id: 6, name: 'Joaquín Silva', email: 'joaquin.silva@correo.cl', memberSince: '2023-09-30' },
  { id: 7, name: 'Antonia Martínez', email: 'antonia.martinez@correo.cl', memberSince: '2024-06-17' },
  { id: 8, name: 'Tomás Sepúlveda', email: 'tomas.sepulveda@correo.cl', memberSince: '2022-02-25' },
  { id: 9, name: 'Isidora Morales', email: 'isidora.morales@correo.cl', memberSince: '2025-10-03' },
  { id: 10, name: 'Vicente Fuentes', email: 'vicente.fuentes@correo.cl', memberSince: '2026-01-09' },
];

const isbnOf = (title) => books.find((b) => b.title === title).isbn;

// status: "activo" = el libro aún está prestado · "devuelto" = ya fue devuelto
const rawLoans = [
  [1, 'La casa de los espíritus', '2026-12-01', '2026-12-15', 'activo'],
  [1, 'Fahrenheit 451', '2026-12-10', '2026-12-24', 'activo'],
  [1, 'Desolación', '2026-10-02', '2026-10-16', 'devuelto'],
  [2, 'Cien años de soledad', '2026-12-05', '2026-12-19', 'activo'],
  [2, '1984', '2026-12-11', '2026-12-25', 'activo'],
  [2, 'El Hobbit', '2026-12-12', '2026-12-26', 'activo'],
  [3, 'Cien años de soledad', '2026-12-08', '2026-12-22', 'activo'],
  [3, 'Veinte poemas de amor y una canción desesperada', '2026-11-03', '2026-11-17', 'devuelto'],
  [4, 'Pedro Páramo', '2026-12-09', '2026-12-23', 'activo'],
  [4, 'El nombre de la rosa', '2026-12-09', '2026-12-23', 'activo'],
  [4, 'Sapiens', '2026-09-15', '2026-09-29', 'devuelto'],
  [5, 'Rayuela', '2026-12-13', '2026-12-27', 'activo'],
  [5, 'Rayuela', '2026-08-01', '2026-08-15', 'devuelto'],
  [5, 'El principito', '2026-12-14', '2026-12-28', 'activo'],
  [6, 'Rayuela', '2026-12-02', '2026-12-16', 'activo'],
  [6, 'Fundación', '2026-12-15', '2026-12-29', 'activo'],
  [7, 'La invención de Morel', '2026-12-03', '2026-12-17', 'activo'],
  [7, 'Asesinato en el Orient Express', '2026-12-16', '2026-12-30', 'activo'],
  [7, 'Altazor', '2026-12-16', '2026-12-30', 'activo'],
  [8, 'Las venas abiertas de América Latina', '2026-12-04', '2026-12-18', 'activo'],
  [8, 'Hijo de ladrón', '2026-11-20', '2026-12-04', 'devuelto'],
  [9, 'Los detectives salvajes', '2026-12-17', '2026-12-31', 'activo'],
  [9, 'Cien años de soledad', '2026-12-17', '2026-12-31', 'activo'],
  [9, 'La sombra del viento', '2026-12-18', '2027-01-01', 'activo'],
];
// El usuario 10 (Vicente Fuentes) no tiene préstamos: sirve para mostrar el estado vacío.

export const loans = rawLoans.map(([userId, title, loanDate, dueDate, status], i) => ({
  id: i + 1,
  userId,
  isbn: isbnOf(title),
  loanDate,
  dueDate,
  status,
}));
