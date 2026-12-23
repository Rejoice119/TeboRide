package com.teboride.api.identity;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.core.SdkBytes;
import software.amazon.awssdk.services.rekognition.RekognitionClient;
import software.amazon.awssdk.services.rekognition.model.*;
import java.util.Optional;

@Service
@Profile("prod")
public class ProdFaceVerificationService implements FaceVerificationService {
    private final RekognitionClient client;
    private final String collection;

    public ProdFaceVerificationService(RekognitionClient client, @Value("${teboride.aws.rekognition-collection}") String collection) {
        this.client = client;
        this.collection = collection;
    }

    @Override
    public Verification verifyDriver(byte[] image) {
        return new Verification(Optional.empty(), "Provide ID reference and live selfie");
    }

    @Override
    public Verification compareDriverImages(byte[] idReference, byte[] liveSelfie) {
        CompareFacesResponse result = client.compareFaces(CompareFacesRequest.builder()
            .sourceImage(Image.builder().bytes(SdkBytes.fromByteArray(idReference)).build())
            .targetImage(Image.builder().bytes(SdkBytes.fromByteArray(liveSelfie)).build())
            .similarityThreshold(85f).build());
        Optional<Match> match = result.faceMatches().stream().filter(m -> m.similarity() >= 85f).findFirst()
            .map(m -> new Match("driver-id-match", m.similarity(), "VERIFIED"));
        return new Verification(match, "");
    }

    @Override
    public Verification checkPassenger(String passengerId, byte[] image) {
        SearchFacesByImageResponse result = client.searchFacesByImage(SearchFacesByImageRequest.builder()
            .collectionId(collection).image(Image.builder().bytes(SdkBytes.fromByteArray(image)).build())
            .faceMatchThreshold(95f).maxFaces(10).build());
        Optional<Match> match = result.faceMatches().stream().filter(m -> m.similarity() >= 95f).findFirst()
            .map(m -> new Match(m.face().externalImageId(), m.similarity(), "BLOCKED"));
        return new Verification(match, "");
    }

    @Override
    public String indexFace(String subjectId, byte[] image) {
        IndexFacesResponse result = client.indexFaces(IndexFacesRequest.builder().collectionId(collection)
            .image(Image.builder().bytes(SdkBytes.fromByteArray(image)).build())
            .externalImageId(subjectId).qualityFilter(QualityFilter.AUTO).build());
        if (result.faceRecords().isEmpty()) throw new IllegalArgumentException("No usable face found");
        return result.faceRecords().get(0).face().faceId();
    }
}
