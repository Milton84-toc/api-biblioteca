-- CreateTable
CREATE TABLE "public"."Autor" (
    "id_autor" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "nacionalidad" TEXT,
    "biografia" TEXT,
    "correo" TEXT NOT NULL,

    CONSTRAINT "Autor_pkey" PRIMARY KEY ("id_autor")
);

-- CreateTable
CREATE TABLE "public"."Categoria" (
    "id_categoria" TEXT NOT NULL,
    "nombre_categoria" TEXT NOT NULL,
    "clasificacion" TEXT NOT NULL,

    CONSTRAINT "Categoria_pkey" PRIMARY KEY ("id_categoria")
);

-- CreateTable
CREATE TABLE "public"."Libro" (
    "id_libro" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "anio_publicacion" INTEGER NOT NULL,
    "resumen" TEXT,
    "autor_id" TEXT NOT NULL,
    "categoria_id" TEXT NOT NULL,

    CONSTRAINT "Libro_pkey" PRIMARY KEY ("id_libro")
);

-- CreateIndex
CREATE UNIQUE INDEX "Autor_correo_key" ON "public"."Autor"("correo");

-- AddForeignKey
ALTER TABLE "public"."Libro" ADD CONSTRAINT "Libro_autor_id_fkey" FOREIGN KEY ("autor_id") REFERENCES "public"."Autor"("id_autor") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Libro" ADD CONSTRAINT "Libro_categoria_id_fkey" FOREIGN KEY ("categoria_id") REFERENCES "public"."Categoria"("id_categoria") ON DELETE RESTRICT ON UPDATE CASCADE;
