'use server'

import DBConnector from "../../prisma/DBConnection";
import { Brand, PrismaClient } from "../../generated/prisma/client";
import { cacheLife, cacheTag } from "next/cache";

const conn: DBConnector = new DBConnector();
const prisma: PrismaClient = conn.connector;

export async function getAllBrands(): Promise<Brand[]>{
    'use cache'
    cacheTag('brands')
    cacheLife('days')
    return prisma.brand.findMany();
}