'use server'

import DBConnector from "../../prisma/DBConnection";
import { Spool, PrismaClient } from "../../generated/prisma/client";
import { cacheLife, cacheTag } from "next/cache";

const conn: DBConnector = new DBConnector();
const prisma: PrismaClient = conn.connector;

export async function getAllSpools(): Promise<Spool[]>{
    'use cache'
    cacheTag('spools')
    cacheLife('days')
    return prisma.spool.findMany();
}