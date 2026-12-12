'use server'

import DBConnector from "../../prisma/DBConnection";
import { Material, PrismaClient } from "../../generated/prisma/client";
import { cacheLife, cacheTag } from "next/cache";

const conn: DBConnector = new DBConnector();
const prisma: PrismaClient = conn.connector;

export async function getAllMaterials(): Promise<Material[]>{
    'use cache'
    cacheTag('materials')
    cacheLife('days')
    return prisma.material.findMany();
}