export type InteractionType = "COMMENT" | "FOLLOW" | "LIKE";

export interface InteractionResponseModel {
    interactionType: InteractionType;
    content: string;
    interactedUserHandle: string;
    posterUserHandle: string;
}