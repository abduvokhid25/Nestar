import { ObjectId } from 'bson';
export const availableAgentSorts = ["creastedAt"," updateeAt", "memberLike", "memberViews"," memberRank"]
export const availableMemberSorts = ["creastedAt"," updateeAt", "memberLike", "memberViews"]
export const shapeIntoMongoObjectId = (target: any) => {
    return typeof target === 'string' ? new ObjectId(target) : target;
};